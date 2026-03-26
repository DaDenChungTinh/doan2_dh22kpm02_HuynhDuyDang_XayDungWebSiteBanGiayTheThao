import { ArrowUpRight, Calendar, Loader2, Package, ShoppingBag, TrendingUp, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, Tooltip as RechartsTooltip, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { apiGetAllOrdersForAdmin } from "../../api/admin";

const STATUS_COLORS = {
  Delivered: "#000000", // Đen 
  Pending:   "#d1d5db", // Gray-300
  Shipping:  "#6b7280", // Gray-500
  Cancelled: "#ef4444", // Giữ đỏ cho lỗi/hủy
};

const Dashboard = () => {
  const [allOrders, setAllOrders] = useState([]);
  const [timeFilter, setTimeFilter] = useState("30");
  const [stats, setStats] = useState({ totalRevenue: 0, totalOrders: 0 });
  const [revenueData, setRevenueData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [topProductsData, setTopProductsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await apiGetAllOrdersForAdmin();
        if (res.success) { setAllOrders(res.result); processData(res.result, "30"); }
      } catch (error) { console.error("Lỗi lấy dữ liệu dashboard", error); } 
      finally { setLoading(false); }
    };
    fetchStats();
  }, []);

  useEffect(() => {
    if (allOrders.length > 0) processData(allOrders, timeFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeFilter]);

  const processData = (orders, days) => {
    const now = new Date();
    const filteredOrders = orders.filter((o) => {
      if (days === "all") return true;
      const diffDays = Math.ceil(Math.abs(now - new Date(o.createdAt)) / (1000 * 60 * 60 * 24));
      return diffDays <= parseInt(days);
    });

    const totalRevenue = filteredOrders.filter((o) => o.status === "Delivered").reduce((sum, o) => sum + o.totalPrice, 0);
    setStats({ totalRevenue, totalOrders: filteredOrders.length });

    const revMap = {};
    filteredOrders.forEach((o) => {
      if (o.status === "Delivered") {
        const d = new Date(o.createdAt);
        const dateStr = `${d.getDate()}/${d.getMonth() + 1}`;
        revMap[dateStr] = (revMap[dateStr] || 0) + o.totalPrice;
      }
    });
    setRevenueData(Object.keys(revMap).map((date) => ({ date, revenue: revMap[date] })).reverse().slice(-15));

    const statusMap = {};
    filteredOrders.forEach((o) => { statusMap[o.status] = (statusMap[o.status] || 0) + 1; });
    setStatusData(Object.keys(statusMap).map((status) => ({ name: status, value: statusMap[status] })));

    const productMap = {};
    filteredOrders.forEach((o) => {
      if (o.status === "Delivered") {
        o.orderItems?.forEach((item) => {
          const shortName = item.name.length > 20 ? item.name.substring(0, 20) + "…" : item.name;
          productMap[shortName] = (productMap[shortName] || 0) + item.qty;
        });
      }
    });
    setTopProductsData(Object.keys(productMap).map((name) => ({ name, qty: productMap[name] })).sort((a, b) => b.qty - a.qty).slice(0, 5));
  };

  const formatCurrency = (value) => new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) return (
      <div className="bg-black text-white px-4 py-3 rounded-sm shadow-xl">
        <p className="font-bold text-[10px] tracking-widest uppercase mb-1">{label}</p>
        <p className="text-sm font-black">{formatCurrency(payload[0].value)}</p>
      </div>
    );
    return null;
  };

  if (loading) return (
    <div className="flex h-[80vh] items-center justify-center font-sans">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="animate-spin text-black" size={32} />
        <p className="text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase">Đang tải dữ liệu...</p>
      </div>
    </div>
  );

  return (
    <div className="font-sans space-y-8 pb-10 animate-[fadeUp_0.4s_ease_both]">
      <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }`}</style>

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-black text-black uppercase tracking-widest">Tổng quan hệ thống</h2>
        <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-sm px-4 py-2">
          <Calendar size={16} className="text-black" />
          <select value={timeFilter} onChange={(e) => setTimeFilter(e.target.value)} className="text-xs font-bold uppercase tracking-widest text-black bg-transparent outline-none cursor-pointer">
            <option value="7">7 ngày qua</option>
            <option value="30">30 ngày qua</option>
            <option value="90">3 tháng qua</option>
            <option value="all">Toàn bộ</option>
          </select>
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { Icon: TrendingUp, label: "Doanh thu", value: formatCurrency(stats.totalRevenue), sub: "Đơn đã giao", linkTo: null },
          { Icon: ShoppingBag, label: "Tổng đơn hàng", value: `${stats.totalOrders}`, sub: "Lượt đặt", linkTo: "/admin/orders" },
          { Icon: Package, label: "Sản phẩm", value: "QUẢN LÝ", sub: "Kho hàng", linkTo: "/admin/products" },
          { Icon: Users, label: "Khách hàng", value: "QUẢN LÝ", sub: "Tài khoản", linkTo: "/admin/users" },
        ].map(({ Icon, label, value, sub, linkTo }, i) => {
          const El = linkTo ? "a" : "div";
          return (
            <El key={i} href={linkTo} className={`border border-gray-200 bg-white rounded-sm p-6 flex flex-col group transition-colors ${linkTo ? "hover:border-black cursor-pointer" : ""}`}>
              <div className="flex items-start justify-between mb-8">
                <div className={`w-10 h-10 flex items-center justify-center rounded-sm transition-colors ${linkTo ? "bg-gray-100 group-hover:bg-black group-hover:text-white" : "bg-black text-white"}`}>
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                {linkTo && <ArrowUpRight size={16} className="text-gray-300 group-hover:text-black transition-colors" />}
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">{label}</p>
              <p className="text-2xl font-black text-black uppercase tracking-wider">{value}</p>
            </El>
          );
        })}
      </div>

      {/* ── Charts row 1 ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Line Chart */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-sm p-8">
          <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
            <div>
              <h3 className="text-base font-black text-black uppercase tracking-widest">Biểu đồ doanh thu</h3>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1 font-bold">Dựa trên đơn đã giao</p>
            </div>
          </div>
          <div className="h-72 w-full">
            {revenueData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#000000" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#000000" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#9ca3af", fontSize: 10, fontWeight: 700 }} dy={10} />
                  <YAxis tickFormatter={(v) => `${(v / 1000000).toFixed(0)}tr`} axisLine={false} tickLine={false} tick={{ fill: "#9ca3af", fontSize: 10, fontWeight: 700 }} dx={-10} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="revenue" stroke="#000000" strokeWidth={3} dot={{ r: 4, fill: "#fff", stroke: "#000", strokeWidth: 2 }} activeDot={{ r: 6, fill: "#000" }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400 text-xs font-bold uppercase tracking-widest">Không có dữ liệu</div>
            )}
          </div>
        </div>

        {/* Status Pie Chart */}
        <div className="bg-white border border-gray-200 rounded-sm p-8 flex flex-col">
          <h3 className="text-base font-black text-black uppercase tracking-widest mb-1">Trạng thái đơn</h3>
          <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-8 border-b border-gray-100 pb-4">Tỷ lệ theo loại</p>
          <div className="flex-1 w-full min-h-[250px]">
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="45%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value" stroke="none">
                    {statusData.map((entry, i) => <Cell key={`cell-${i}`} fill={STATUS_COLORS[entry.name] || "#9ca3af"} />)}
                  </Pie>
                  <RechartsTooltip 
                    formatter={(v) => [`${v} đơn`, "Số lượng"]} 
                    contentStyle={{ borderRadius: "2px", border: "1px solid #e5e7eb", boxShadow: "none", fontFamily: "inherit", fontSize: "12px", fontWeight: "bold" }} 
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="square" iconSize={10} formatter={(v) => <span style={{ color: "#4b5563", fontSize: "10px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px" }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400 text-xs font-bold uppercase tracking-widest">Không có dữ liệu</div>
            )}
          </div>
        </div>
      </div>

      {/* ── Top Products Bar Chart ── */}
      <div className="bg-white border border-gray-200 rounded-sm p-8">
        <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
          <div>
            <h3 className="text-base font-black text-black uppercase tracking-widest">Top sản phẩm bán chạy</h3>
            <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mt-1">Dựa trên đơn đã giao</p>
          </div>
        </div>
        <div className="h-80 w-full">
          {topProductsData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProductsData} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={180} tick={{ fill: "#4b5563", fontSize: 11, fontWeight: "bold" }} />
                <RechartsTooltip 
                  formatter={(v) => [`${v} đôi`, "Đã bán"]} 
                  cursor={{ fill: "#f9fafb" }} 
                  contentStyle={{ borderRadius: "2px", border: "1px solid #000", backgroundColor: "#000", color: "#fff", fontFamily: "inherit", fontSize: "12px", fontWeight: "bold" }} 
                />
                <Bar dataKey="qty" radius={[0, 4, 4, 0]} barSize={28}>
                  {topProductsData.map((_, i) => (
                    <Cell key={`cell-${i}`} fill={["#000000", "#374151", "#6b7280", "#9ca3af", "#d1d5db"][i] || "#000"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400 text-xs font-bold uppercase tracking-widest">Không có dữ liệu</div>
          )}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;