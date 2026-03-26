import { Edit, Image as ImageIcon, Loader2, Plus, Save, Trash2, UploadCloud, X, ListTree } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { apiCreateCategory, apiDeleteCategory, apiGetAllCategoriesAdmin, apiUpdateCategory, apiUploadImage } from "../../api/admin";

const INP = "w-full bg-transparent border border-gray-300 rounded-sm px-4 py-3 text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors";
const LBL = "block text-[10px] font-bold tracking-widest uppercase text-gray-500 mb-2";

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "", image: "" });
  const [formLoading, setFormLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await apiGetAllCategoriesAdmin();
      if (res.success) setCategories(res.result);
    } catch (error) {
      toast.error("Lỗi lấy danh sách danh mục");
    } finally {
      setLoading(false);
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Vui lòng chọn file hình ảnh!");
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const triggerEdit = (cat) => {
    setEditId(cat._id);
    setFormData({ name: cat.name, description: cat.description || "", image: cat.image || "" });
    setImagePreview(cat.image || "");
    setImageFile(null);
  };

  const cancelEdit = () => {
    setEditId(null);
    setFormData({ name: "", description: "", image: "" });
    setImagePreview("");
    setImageFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return toast.error("Tên danh mục là bắt buộc");
    setFormLoading(true);
    try {
      let finalImageUrl = formData.image;
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append("image", imageFile);
        const uploadRes = await apiUploadImage(uploadData);
        if (uploadRes.success) finalImageUrl = uploadRes.url;
      }
      
      const payload = { ...formData, image: finalImageUrl };
      
      if (editId) {
        const res = await apiUpdateCategory(editId, payload);
        if (res.success) {
          toast.success("Cập nhật thành công");
          setCategories(categories.map((c) => (c._id === editId ? res.result : c)));
          cancelEdit();
        }
      } else {
        const res = await apiCreateCategory(payload);
        if (res.success) {
          toast.success("Thêm mới thành công");
          setCategories([res.result, ...categories]);
          cancelEdit();
        } else {
          Swal.fire({
            title: "Lỗi", text: res.message || "Thêm mới thất bại", icon: "error",
            confirmButtonText: "ĐÓNG", confirmButtonColor: "#000",
            customClass: { popup: "rounded-sm", confirmButton: "rounded-sm font-bold uppercase tracking-widest" }
          });
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Thao tác thất bại");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    const result = await Swal.fire({
      title: "XÓA DANH MỤC?",
      text: `Danh mục ${name} sẽ bị xóa. Các sản phẩm liên kết có thể bị ảnh hưởng.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#9ca3af",
      confirmButtonText: "XÓA",
      cancelButtonText: "HỦY",
      customClass: {
        popup: "rounded-sm",
        confirmButton: "rounded-sm font-bold uppercase tracking-widest",
        cancelButton: "rounded-sm font-bold uppercase tracking-widest"
      },
    });
    
    if (result.isConfirmed) {
      try {
        const res = await apiDeleteCategory(id);
        if (res.success) {
          toast.success("Đã xóa thành công");
          setCategories(categories.filter((c) => c._id !== id));
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Xóa thất bại");
      }
    }
  };

  return (
    <div className="font-sans animate-[fadeUp_0.4s_ease_both]">
      <div className="mb-8">
        <h2 className="text-2xl font-black text-black uppercase tracking-widest">Danh Mục</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── FORM ── */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-sm sticky top-8">
            <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center gap-3">
              {editId ? <Edit size={16} className="text-black" /> : <Plus size={16} className="text-black" />}
              <h3 className="font-black text-black uppercase tracking-widest text-sm">
                {editId ? "Chỉnh sửa" : "Thêm mới"}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className={LBL}>Tên danh mục *</label>
                <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={INP} placeholder="VD: Giày Thể Thao..." />
              </div>
              
              <div>
                <label className={LBL}>Mô tả</label>
                <textarea rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className={`${INP} resize-none`} placeholder="Mô tả ngắn..." />
              </div>

              <div>
                <label className={LBL}>Ảnh đại diện</label>
                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 border border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden shrink-0 rounded-sm">
                    {imagePreview ? <img src={imagePreview} alt="preview" className="w-full h-full object-cover" /> : <ImageIcon size={24} className="text-gray-300" />}
                  </div>
                  <div className="flex-1 flex flex-col items-start gap-2">
                    <input type="file" id="cat-image" accept="image/*" onChange={handleImageSelect} className="hidden" />
                    <label htmlFor="cat-image" className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-white text-black border border-black rounded-sm cursor-pointer hover:bg-black hover:text-white transition-colors">
                      <UploadCloud size={14} /> CHỌN ẢNH
                    </label>
                    {imagePreview && (
                      <button type="button" onClick={() => { setImagePreview(""); setImageFile(null); setFormData({ ...formData, image: "" }); }} className="text-[10px] font-bold uppercase tracking-widest text-red-500 hover:text-red-700">
                        Xóa ảnh
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button type="submit" disabled={formLoading} className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-3 rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-gray-800 disabled:opacity-50 transition-colors">
                  {formLoading ? <><Loader2 size={16} className="animate-spin" /> ĐANG LƯU...</> : editId ? "LƯU THAY ĐỔI" : "THÊM MỚI"}
                </button>
                {editId && (
                  <button type="button" onClick={cancelEdit} className="w-12 flex items-center justify-center border border-gray-300 text-gray-500 rounded-sm hover:bg-gray-100 transition-colors">
                    <X size={18} />
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* ── LIST ── */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-sm">
          <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between bg-gray-50">
            <h3 className="font-black text-black uppercase tracking-widest text-sm">Danh sách</h3>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{categories.length} Danh mục</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-gray-200">
                  {["Hình ảnh", "Tên danh mục", "Mã Slug", "Thao tác"].map((h, i) => (
                    <th key={h} className={`px-6 py-4 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 ${i === 3 ? "text-right" : ""}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr><td colSpan="4" className="text-center py-20"><Loader2 className="animate-spin inline text-black" size={28} /></td></tr>
                ) : categories.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-20">
                      <ListTree size={32} className="text-gray-200 mx-auto mb-3" strokeWidth={1} />
                      <p className="text-gray-400 text-sm">Chưa có dữ liệu</p>
                    </td>
                  </tr>
                ) : (
                  categories.map((cat) => (
                    <tr key={cat._id} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-6 py-4 w-28">
                        <div className="w-16 h-16 border border-gray-200 bg-gray-50 flex items-center justify-center rounded-sm overflow-hidden">
                          <img src={cat.image || "https://placehold.co/200x200?text=IMG"} alt={cat.name} className="w-full h-full object-cover" />
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-black uppercase tracking-wide">{cat.name}</p>
                        {cat.description && <p className="text-[10px] text-gray-500 mt-1 truncate max-w-[200px]">{cat.description}</p>}
                      </td>
                      <td className="px-6 py-4">
                        <code className="text-[10px] text-gray-500 bg-gray-100 px-2 py-1 rounded-sm">{cat.slug}</code>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => triggerEdit(cat)} className="p-2 border border-gray-300 text-gray-600 hover:border-black hover:text-black rounded-sm transition-colors">
                            <Edit size={14} />
                          </button>
                          <button onClick={() => handleDelete(cat._id, cat.name)} className="p-2 border border-red-200 text-red-500 hover:bg-red-50 hover:border-red-300 rounded-sm transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default AdminCategories;