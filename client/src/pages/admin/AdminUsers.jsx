import { Loader2, Mail, Phone, Search, Shield, Trash2, User, ChevronDown, UserCog } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { apiDeleteUser, apiGetAllUsers, apiUpdateUserRole } from "../../api/admin";
import Pagination from "../../components/Pagination";

const ROLE_CFG = {
  admin: { label: "ADMIN", cls: "bg-black text-white border-black", dot: "bg-white" },
  user:  { label: "USER",  cls: "bg-gray-100 text-gray-600 border-gray-200", dot: "bg-gray-400" },
};

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    const timer = setTimeout(() => { fetchUsers(); }, 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line
  }, [page, searchTerm, sort]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await apiGetAllUsers({ page, limit: 8, keyword: searchTerm, sort });
      if (res.success) { setUsers(res.result); setTotalPages(res.pages); }
    } catch (error) { toast.error("Lỗi tải danh sách người dùng"); } 
    finally { setLoading(false); }
  };

  const handleRoleChange = async (user) => {
    const newRole = user.role === "admin" ? "user" : "admin";
    const result = await Swal.fire({
      title: "THAY ĐỔI QUYỀN HẠN?", text: `Chuyển ${user.name} thành ${newRole.toUpperCase()}?`, icon: "question",
      showCancelButton: true, confirmButtonColor: "#000", cancelButtonColor: "#9ca3af", confirmButtonText: "XÁC NHẬN", cancelButtonText: "HỦY",
      customClass: { popup: "rounded-sm", confirmButton: "rounded-sm font-bold uppercase tracking-widest", cancelButton: "rounded-sm font-bold uppercase tracking-widest" },
    });
    if (result.isConfirmed) {
      try {
        const res = await apiUpdateUserRole(user._id, newRole);
        if (res.success) { toast.success(res.message); setUsers(users.map((u) => u._id === user._id ? { ...u, role: newRole } : u)); }
      } catch (error) { toast.error(error.response?.data?.message || "Lỗi cập nhật quyền"); }
    }
  };

  const handleDeleteUser = async (id, name) => {
    const result = await Swal.fire({
      title: "XÓA TÀI KHOẢN?", text: `Tài khoản ${name} sẽ bị xóa vĩnh viễn.`, icon: "warning",
      showCancelButton: true, confirmButtonColor: "#ef4444", cancelButtonColor: "#9ca3af", confirmButtonText: "XÓA TÀI KHOẢN", cancelButtonText: "HỦY",
      customClass: { popup: "rounded-sm", confirmButton: "rounded-sm font-bold uppercase tracking-widest", cancelButton: "rounded-sm font-bold uppercase tracking-widest" },
    });
    if (result.isConfirmed) {
      try {
        const res = await apiDeleteUser(id);
        if (res.success) { toast.success(res.message); setUsers(users.filter((u) => u._id !== id)); }
      } catch (error) { toast.error(error.response?.data?.message || "Không thể xóa người dùng này"); }
    }
  };

  return (
    <div className="font-sans animate-[fadeUp_0.4s_ease_both] h-full flex flex-col">
      <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }`}</style>
      
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 shrink-0">
        <h2 className="text-2xl font-black text-black uppercase tracking-widest">Khách Hàng</h2>
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-sm px-4 py-2">
          <UserCog size={16} className="text-black" />
          <span className="text-xs font-bold text-black uppercase tracking-widest">{users.length} Tài khoản</span>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-sm flex flex-col flex-1 overflow-hidden">
        {/* ── Toolbar ── */}
        <div className="px-6 py-5 border-b border-gray-200 flex flex-col md:flex-row gap-4 bg-gray-50 shrink-0">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input type="text" placeholder="Tìm theo tên, email..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }} 
              className="w-full bg-transparent border border-gray-300 rounded-sm pl-11 pr-4 py-3 text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors" />
          </div>
          <div className="relative w-full md:w-56">
            <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} 
              className="w-full bg-transparent border border-gray-300 rounded-sm pl-4 pr-10 py-3 text-sm text-black font-bold uppercase tracking-wider outline-none focus:border-black transition-colors appearance-none cursor-pointer">
              <option value="newest">MỚI NHẤT</option>
              <option value="oldest">CŨ NHẤT</option>
              <option value="name_asc">TÊN (A–Z)</option>
              <option value="name_desc">TÊN (Z–A)</option>
            </select>
            <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* ── Table ── */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-gray-200">
                {["Khách hàng", "Liên hệ", "Vai trò", "Ngày tham gia", "Thao tác"].map((h, i) => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 ${i >= 2 ? "text-center" : ""}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan="5" className="text-center py-20"><Loader2 className="animate-spin inline text-black" size={28} /></td></tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-20">
                    <User size={32} className="text-gray-200 mx-auto mb-3" strokeWidth={1} />
                    <p className="text-gray-400 text-sm">Không tìm thấy tài khoản nào.</p>
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const role = ROLE_CFG[user.role] || ROLE_CFG.user;
                  const initials = user.name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
                  return (
                    <tr key={user._id} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-sm bg-gray-100 border border-gray-200 flex items-center justify-center text-black text-sm font-black shrink-0">
                            {initials}
                          </div>
                          <div>
                            <p className="font-bold uppercase tracking-wide text-black text-sm">{user.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-gray-500 text-xs"><Mail size={12} /> {user.email}</div>
                          <div className="flex items-center gap-2 text-gray-500 text-xs"><Phone size={12} /> {user.phone || "N/A"}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-sm text-[10px] font-bold tracking-widest border ${role.cls}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${role.dot}`} /> {role.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-xs font-bold text-gray-400 tracking-widest">
                        {new Date(user.createdAt).toLocaleDateString("vi-VN")}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleRoleChange(user)} title={user.role === "admin" ? "Hạ quyền User" : "Cấp quyền Admin"}
                            className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase px-3 py-2 bg-white text-black border border-gray-300 rounded-sm hover:border-black transition-colors">
                            <Shield size={12} /> {user.role === "admin" ? "HẠ QUYỀN" : "CẤP ADMIN"}
                          </button>
                          {user.role !== "admin" && (
                            <button onClick={() => handleDeleteUser(user._id, user.name)} title="Xóa tài khoản"
                              className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase px-3 py-2 bg-white text-red-500 border border-gray-300 rounded-sm hover:border-red-500 hover:bg-red-50 transition-colors">
                              <Trash2 size={12} /> XÓA
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* ── Pagination ── */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 shrink-0">
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;