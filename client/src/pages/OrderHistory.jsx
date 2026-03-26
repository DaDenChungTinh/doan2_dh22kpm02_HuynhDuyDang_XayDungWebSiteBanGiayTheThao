import { useEffect, useState } from "react";
import { apiGetMyOrders, apiCancelMyOrder } from "../api/order";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import {
  Package,
  ArrowRight,
  ShoppingBag,
  MapPin,
  CreditCard,
  ChevronDown,
  ChevronUp,
  Tag,
  Truck,
} from "lucide-react";

const Spinner = () => (
  <svg
    className="animate-spin"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="black"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="10" strokeOpacity=".2" />
    <path d="M12 2a10 10 0 0 1 10 10" stroke="black" />
  </svg>
);

const fmt = (n) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    n,
  );

const STATUS_CFG = {
  Delivered: {
    label: "ĐÃ GIAO",
    cls: "bg-gray-100 text-black border-gray-200",
    dot: "bg-green-500",
    track: "w-full",
    trackColor: "bg-black",
  },
  Cancelled: {
    label: "ĐÃ HỦY",
    cls: "bg-red-50 text-red-600 border-red-200",
    dot: "bg-red-500",
    track: "w-0",
    trackColor: "bg-red-500",
  },
  Shipping: {
    label: "ĐANG GIAO",
    cls: "bg-black text-white border-black",
    dot: "bg-white",
    track: "w-2/3",
    trackColor: "bg-black",
  },
  Pending: {
    label: "CHỜ XỬ LÝ",
    cls: "bg-white text-gray-500 border-gray-300",
    dot: "bg-gray-400",
    track: "w-1/3",
    trackColor: "bg-gray-300",
  },
};

const PAYMENT_LABEL = {
  COD: "Thanh toán khi nhận hàng",
  Paypal: "PayPal",
  Banking: "Chuyển khoản ngân hàng",
};

const Badge = ({ status }) => {
  const s = STATUS_CFG[status] || STATUS_CFG.Pending;
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-sm text-[10px] font-bold tracking-widest uppercase border ${s.cls}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
};

const OrderCard = ({ order, onCancel }) => {
  const [expanded, setExpanded] = useState(false);
  const s = STATUS_CFG[order.status] || {};
  const STEPS = ["Chờ xử lý", "Đang giao", "Đã giao"];

  return (
    <div className="bg-white border border-gray-200 rounded-sm overflow-hidden mb-6 transition-colors hover:border-gray-400">
      {/* ── Top bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-white border border-gray-200 flex items-center justify-center shrink-0">
            <Package size={16} className="text-black" />
          </div>
          <div>
            <p className="font-bold text-sm text-black uppercase tracking-widest">
              #{order._id.substring(0, 8).toUpperCase()}
            </p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
              {new Date(order.createdAt).toLocaleDateString("vi-VN", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Badge status={order.status} />
          <Link
            to={`/order/${order._id}`}
            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-black hover:text-gray-500 transition-colors border-l border-gray-300 pl-4"
          >
            CHI TIẾT <ArrowRight size={12} />
          </Link>
          {order.status === "Pending" && (
            <button
              onClick={() => onCancel(order._id)}
              className="text-[10px] font-bold uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors border-l border-gray-300 pl-4"
            >
              HỦY ĐƠN
            </button>
          )}
        </div>
      </div>

      {/* ── Progress bar ── */}
      {order.status !== "Cancelled" && (
        <div className="px-6 pt-5 pb-3">
          <div className="flex items-center justify-between mb-2">
            {STEPS.map((step, i) => {
              const stepIdx = { "Chờ xử lý": 0, "Đang giao": 1, "Đã giao": 2 };
              const currentIdx =
                stepIdx[
                  STATUS_CFG[order.status]?.label === "ĐÃ GIAO"
                    ? "Đã giao"
                    : STATUS_CFG[order.status]?.label === "ĐANG GIAO"
                      ? "Đang giao"
                      : "Chờ xử lý"
                ] ?? 0;
              const isActive = i <= currentIdx;
              return (
                <span
                  key={step}
                  className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${isActive ? "text-black" : "text-gray-300"}`}
                >
                  {step}
                </span>
              );
            })}
          </div>
          <div className="h-1 bg-gray-100 rounded-none overflow-hidden">
            <div
              className={`h-full transition-all duration-700 ${s.trackColor} ${s.track}`}
            />
          </div>
        </div>
      )}

      {/* ── Product thumbnails preview ── */}
      <div className="px-6 py-5">
        <div className="flex items-center gap-3 flex-wrap">
          {order.orderItems.slice(0, 4).map((item, i) => (
            <div
              key={i}
              className="relative w-16 h-16 rounded-sm overflow-hidden border border-gray-200 bg-gray-50 group"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
          {order.orderItems.length > 4 && (
            <div className="w-16 h-16 rounded-sm border border-gray-200 bg-gray-100 flex items-center justify-center">
              <span className="text-xs font-black text-gray-500">
                +{order.orderItems.length - 4}
              </span>
            </div>
          )}
          <div className="ml-auto text-right">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
              Tổng thanh toán
            </p>
            <p className="font-black text-black text-xl">
              {fmt(order.totalPrice)}
            </p>
          </div>
        </div>
      </div>

      {/* ── Expand toggle ── */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-center gap-2 py-3 border-t border-gray-100 text-[10px] font-bold text-gray-400 tracking-widest uppercase hover:bg-gray-50 hover:text-black transition-colors"
      >
        {expanded ? (
          <>
            <ChevronUp size={14} /> THU GỌN
          </>
        ) : (
          <>
            <ChevronDown size={14} /> XEM CHI TIẾT
          </>
        )}
      </button>

      {/* ── Expanded details ── */}
      {expanded && (
        <div className="border-t border-black bg-white">
          {/* Products list */}
          <div className="p-6 space-y-4">
            <p className="text-[10px] font-bold tracking-widest uppercase text-black mb-4">
              Sản phẩm đã đặt
            </p>
            {order.orderItems.map((item, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center gap-4 bg-white border border-gray-200 rounded-sm p-4"
              >
                <div className="w-20 h-20 overflow-hidden border border-gray-200 shrink-0 bg-gray-50 rounded-sm">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover mix-blend-multiply"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-black text-black uppercase tracking-wide truncate mb-2">
                    {item.name}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 border border-gray-300 px-2 py-1 rounded-sm">
                      <span
                        className="w-2 h-2 rounded-full border border-gray-300 shrink-0"
                        style={{ backgroundColor: item.hexCode || "#000" }}
                      />
                      {item.selectedColor}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 border border-gray-300 px-2 py-1 rounded-sm">
                      SIZE {item.selectedSize}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 border border-gray-300 px-2 py-1 rounded-sm">
                      SL: {item.qty}
                    </span>
                  </div>
                </div>
                <div className="text-right shrink-0 mt-2 sm:mt-0">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                    {fmt(item.price)} / ĐÔI
                  </p>
                  <p className="text-base font-black text-black">
                    {fmt(item.price * item.qty)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Meta info grid */}
          <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Shipping address */}
            <div className="bg-gray-50 rounded-sm p-5 border border-gray-200">
              <div className="flex items-center gap-2 mb-4 border-b border-gray-200 pb-3">
                <MapPin size={14} className="text-black" />
                <p className="text-[10px] font-bold tracking-widest uppercase text-black">
                  Giao hàng tới
                </p>
              </div>
              <p className="text-sm font-bold uppercase tracking-wide text-black mb-1">
                {order.shippingAddress.fullName}
              </p>
              <p className="text-xs text-gray-500 mb-2">
                {order.shippingAddress.phone}
              </p>
              <p className="text-xs text-gray-500 leading-relaxed">
                {order.shippingAddress.address}
              </p>
            </div>

            {/* Payment */}
            <div className="bg-gray-50 rounded-sm p-5 border border-gray-200">
              <div className="flex items-center gap-2 mb-4 border-b border-gray-200 pb-3">
                <CreditCard size={14} className="text-black" />
                <p className="text-[10px] font-bold tracking-widest uppercase text-black">
                  Thanh toán
                </p>
              </div>
              <p className="text-sm font-bold text-black uppercase tracking-wide">
                {PAYMENT_LABEL[order.paymentMethod] || order.paymentMethod}
              </p>
            </div>

            {/* Price breakdown */}
            <div className="bg-gray-50 rounded-sm p-5 border border-gray-200">
              <div className="flex items-center gap-2 mb-4 border-b border-gray-200 pb-3">
                <Tag size={14} className="text-black" />
                <p className="text-[10px] font-bold tracking-widest uppercase text-black">
                  Chi tiết thanh toán
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500">
                  <span>Tiền hàng</span>
                  <span className="text-black">{fmt(order.itemsPrice)}</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500">
                  <div className="flex items-center gap-1">
                    <Truck size={12} /> Vận chuyển
                  </div>
                  <span className="text-black">
                    {order.shippingPrice === 0
                      ? "MIỄN PHÍ"
                      : fmt(order.shippingPrice)}
                  </span>
                </div>
                <div className="border-t border-gray-300 pt-2 flex justify-between items-end mt-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-black">
                    Tổng cộng
                  </span>
                  <span className="text-lg font-black text-black">
                    {fmt(order.totalPrice)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ─── ORDER HISTORY MAIN COMPONENT ─── */
const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await apiGetMyOrders();
      if (res.success) setOrders(res.result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    const confirm = await Swal.fire({
      title: "HỦY ĐƠN HÀNG?",
      text: "Bạn có chắc muốn hủy đơn hàng này? Hành động này không thể hoàn tác.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#9ca3af",
      confirmButtonText: "XÁC NHẬN",
      cancelButtonText: "ĐÓNG",
      customClass: {
        popup: "rounded-sm",
        confirmButton: "rounded-sm font-bold uppercase tracking-widest",
        cancelButton: "rounded-sm font-bold uppercase tracking-widest",
      },
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await apiCancelMyOrder(orderId);
      if (res.success) {
        toast.success("Hủy đơn hàng thành công!");
        setOrders((prev) =>
          prev.map((o) =>
            o._id === orderId ? { ...o, status: "Cancelled" } : o,
          ),
        );
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi khi hủy đơn hàng");
    }
  };

  return (
    <div className="bg-white min-h-screen py-16 md:py-24 font-sans border-t border-gray-100">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-[fadeUp_0.4s_ease_both]">
        {/* Header */}
        <div className="mb-12 border-b border-black pb-4 text-center sm:text-left">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-2">
            Tài Khoản
          </p>
          <h1 className="text-3xl md:text-4xl font-black text-black uppercase tracking-widest">
            Lịch Sử Đơn Hàng
          </h1>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Spinner />
            <p className="text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase">
              Đang tải...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && orders.length === 0 && (
          <div className="bg-gray-50 border border-gray-200 rounded-sm flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 bg-white border border-gray-200 rounded-sm flex items-center justify-center mb-6">
              <ShoppingBag size={32} className="text-black" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-black text-black uppercase tracking-widest mb-3">
              Chưa có đơn hàng nào
            </h3>
            <p className="text-gray-500 text-sm mb-8">
              Bắt đầu mua sắm để khám phá những sản phẩm tuyệt vời của chúng
              tôi.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors"
            >
              Mua sắm ngay <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {/* List Orders */}
        {!loading && orders.length > 0 && (
          <div className="space-y-6">
            {orders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
                onCancel={handleCancelOrder}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
