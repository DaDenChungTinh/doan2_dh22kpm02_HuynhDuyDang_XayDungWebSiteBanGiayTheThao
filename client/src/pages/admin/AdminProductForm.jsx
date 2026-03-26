import { ArrowLeft, ImagePlus, Loader2, Package, Palette, Plus, Ruler, Save, Trash2, UploadCloud, X, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { apiCreateProduct, apiGetAllBrandsAdmin, apiGetAllCategoriesAdmin, apiUpdateProduct, apiUploadMultipleImages } from "../../api/admin";
import { apiGetProductDetail } from "../../api/product";

const INP = "w-full bg-transparent border border-gray-300 rounded-sm px-4 py-3 text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors";
const LBL = "block text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-2";

const AdminProductForm = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!slug;

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEditMode);
  const [productId, setProductId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const [formData, setFormData] = useState({ name: "", description: "", price: "", category: "", brand: "", isPublished: true, variants: [] });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([apiGetAllCategoriesAdmin(), apiGetAllBrandsAdmin()]);
        if (catRes.success) setCategories(catRes.result);
        if (brandRes.success) setBrands(brandRes.result);

        if (isEditMode) {
          const prodRes = await apiGetProductDetail(slug);
          if (prodRes.success) {
            const p = prodRes.result;
            setProductId(p._id);
            const mappedVariants = p.variants.map((v) => ({
              ...v, imagesUI: v.images ? v.images.map((imgUrl) => ({ file: null, url: imgUrl, preview: imgUrl })) : [],
            }));
            setFormData({ name: p.name, description: p.description, price: p.price, category: p.category?._id || "", brand: p.brand?._id || "", isPublished: p.isPublished, variants: mappedVariants });
          }
        }
      } catch (error) { toast.error("Lỗi tải dữ liệu sản phẩm"); } 
      finally { setInitialLoading(false); }
    };
    fetchData();
  }, [slug, isEditMode]);

  const addVariant = () => setFormData((prev) => ({ ...prev, variants: [...prev.variants, { color: "", hexCode: "#000000", imagesUI: [], sizes: [{ size: "", quantity: 0 }] }] }));
  
  const removeVariant = async (vIndex) => {
    const result = await Swal.fire({ title: "Xóa màu sắc này?", text: "Các ảnh và kích thước thuộc màu này sẽ bị xóa!", icon: "warning", showCancelButton: true, confirmButtonColor: "#ef4444", confirmButtonText: "XÓA", cancelButtonText: "HỦY", customClass: { popup: "rounded-sm", confirmButton: "rounded-sm font-bold uppercase tracking-widest", cancelButton: "rounded-sm font-bold uppercase tracking-widest" } });
    if (result.isConfirmed) {
      const newVariants = [...formData.variants];
      newVariants[vIndex].imagesUI.forEach((img) => { if (img.file) URL.revokeObjectURL(img.preview); });
      newVariants.splice(vIndex, 1);
      setFormData({ ...formData, variants: newVariants });
    }
  };

  const updateVariant = (vIndex, field, value) => { const nv = [...formData.variants]; nv[vIndex][field] = value; setFormData({ ...formData, variants: nv }); };
  const addSize = (vIndex) => { const nv = [...formData.variants]; nv[vIndex].sizes.push({ size: "", quantity: 0 }); setFormData({ ...formData, variants: nv }); };
  const removeSize = (vIndex, sIndex) => { const nv = [...formData.variants]; nv[vIndex].sizes.splice(sIndex, 1); setFormData({ ...formData, variants: nv }); };
  const updateSize = (vIndex, sIndex, field, value) => { const nv = [...formData.variants]; nv[vIndex].sizes[sIndex][field] = value; setFormData({ ...formData, variants: nv }); };

  const handleImageSelect = (e, vIndex) => {
    const files = Array.from(e.target.files); if (!files.length) return;
    const cv = formData.variants[vIndex];
    if (cv.imagesUI.length + files.length > 5) return toast.error("Tối đa 5 ảnh mỗi màu!");
    const validFiles = files.filter((f) => f.type.startsWith("image/"));
    const newImagesUI = validFiles.map((file) => ({ file, url: null, preview: URL.createObjectURL(file) }));
    const nv = [...formData.variants]; nv[vIndex].imagesUI = [...cv.imagesUI, ...newImagesUI];
    setFormData({ ...formData, variants: nv }); e.target.value = null;
  };

  const handleRemoveImage = (vIndex, imgIndex) => {
    const nv = [...formData.variants]; const removed = nv[vIndex].imagesUI[imgIndex];
    if (removed.file) URL.revokeObjectURL(removed.preview);
    nv[vIndex].imagesUI.splice(imgIndex, 1); setFormData({ ...formData, variants: nv });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.variants.length === 0) return toast.error("Vui lòng thêm ít nhất 1 biến thể (Màu sắc)");
    for (const v of formData.variants) {
      if (v.imagesUI.length === 0) return toast.error(`Vui lòng chọn ít nhất 1 ảnh cho màu ${v.color || "mới"}`);
      if (v.sizes.length === 0) return toast.error(`Vui lòng thêm ít nhất 1 size cho màu ${v.color}`);
    }
    setLoading(true); const toastId = toast.loading("Đang xử lý và tải ảnh lên...");
    try {
      const payloadVariants = JSON.parse(JSON.stringify(formData.variants));
      for (let i = 0; i < formData.variants.length; i++) {
        const variantUI = formData.variants[i];
        const filesToUpload = variantUI.imagesUI.filter((img) => img.file !== null).map((img) => img.file);
        let uploadedUrls = [];
        if (filesToUpload.length > 0) {
          const uploadData = new FormData(); filesToUpload.forEach((file) => uploadData.append("images", file));
          const uploadRes = await apiUploadMultipleImages(uploadData);
          if (uploadRes.success) uploadedUrls = uploadRes.urls; else throw new Error(`Lỗi tải ảnh màu ${variantUI.color}`);
        }
        let newUrlIndex = 0;
        const finalImages = variantUI.imagesUI.map((img) => { if (img.url) return img.url; return uploadedUrls[newUrlIndex++]; });
        payloadVariants[i].images = finalImages; delete payloadVariants[i].imagesUI;
      }
      const finalPayload = { ...formData, variants: payloadVariants };
      if (isEditMode) { await apiUpdateProduct(productId, finalPayload); toast.success("Cập nhật thành công", { id: toastId }); } 
      else { await apiCreateProduct(finalPayload); toast.success("Thêm mới thành công", { id: toastId }); }
      navigate("/admin/products");
    } catch (error) { toast.error(error.message || "Lỗi lưu sản phẩm", { id: toastId }); } 
    finally { setLoading(false); }
  };

  if (initialLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin text-black" size={36} /></div>;

  return (
    <div className="font-sans max-w-5xl mx-auto pb-32 animate-[fadeUp_0.4s_ease_both]">
      <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }`}</style>

      {/* ── Page header ── */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="w-10 h-10 border border-gray-300 rounded-sm flex items-center justify-center hover:bg-gray-100 transition-colors">
          <ArrowLeft size={16} className="text-black" />
        </button>
        <div>
          <h1 className="text-2xl font-black text-black uppercase tracking-widest">{isEditMode ? "Sửa sản phẩm" : "Thêm sản phẩm mới"}</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* ── Block 1: Basic info ── */}
        <div className="bg-white border border-gray-200 rounded-sm">
          <div className="px-6 py-5 border-b border-gray-200 flex items-center gap-3 bg-gray-50">
            <Package size={16} className="text-black" />
            <h2 className="font-black text-black uppercase tracking-widest text-sm">Thông tin cơ bản</h2>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="md:col-span-2">
              <label className={LBL}>Tên sản phẩm *</label>
              <input required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={INP} placeholder="VD: Nike Air Force 1 Low '07" />
            </div>
            <div>
              <label className={LBL}>Giá bán (VNĐ) *</label>
              <input required type="number" min="0" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className={INP} placeholder="VD: 2500000" />
            </div>
            <div>
              <label className={LBL}>Danh mục *</label>
              <select required value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className={`${INP} cursor-pointer`}>
                <option value="">— Chọn danh mục —</option>
                {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className={LBL}>Thương hiệu *</label>
              <select required value={formData.brand} onChange={(e) => setFormData({ ...formData, brand: e.target.value })} className={`${INP} cursor-pointer`}>
                <option value="">— Chọn thương hiệu —</option>
                {brands.map((b) => <option key={b._id} value={b._id}>{b.name}</option>)}
              </select>
            </div>
            <div className="flex items-center pt-2">
              <label className="flex items-center gap-3 cursor-pointer select-none group">
                <div className={`relative w-12 h-6 rounded-full transition-colors duration-200 shrink-0 ${formData.isPublished ? "bg-black" : "bg-gray-300"}`}>
                  <input type="checkbox" checked={formData.isPublished} onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })} className="sr-only" />
                  <span className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-200" style={{ transform: formData.isPublished ? "translateX(24px)" : "translateX(0)" }} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-black">Hiển thị sản phẩm</p>
                </div>
              </label>
            </div>
            <div className="md:col-span-2">
              <label className={LBL}>Mô tả chi tiết</label>
              <textarea rows={4} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className={`${INP} resize-none`} placeholder="Nhập mô tả chi tiết..." />
            </div>
          </div>
        </div>

        {/* ── Block 2: Variants ── */}
        <div className="bg-white border border-gray-200 rounded-sm">
          <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between bg-gray-50">
            <div className="flex items-center gap-3">
              <Palette size={16} className="text-black" />
              <h2 className="font-black text-black uppercase tracking-widest text-sm">Biến thể (Màu & Size)</h2>
            </div>
            <button type="button" onClick={addVariant} className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
              <Plus size={14} /> Thêm màu
            </button>
          </div>

          <div className="p-8 space-y-8">
            {formData.variants.map((variant, vIndex) => (
              <div key={vIndex} className="relative bg-gray-50 border border-gray-200 rounded-sm p-6 group">
                <button type="button" onClick={() => removeVariant(vIndex)} className="absolute -top-3 -right-3 w-8 h-8 bg-white border border-gray-200 text-red-500 hover:bg-red-50 hover:border-red-200 rounded-sm flex items-center justify-center transition-colors shadow-sm">
                  <Trash2 size={14} />
                </button>

                <div className="flex items-center gap-4 mb-6 border-b border-gray-200 pb-4">
                  <div className="w-8 h-8 border border-gray-300 rounded-sm shrink-0" style={{ backgroundColor: variant.hexCode || "#000" }} />
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Biến thể #{vIndex + 1}</p>
                    <p className="text-sm font-black text-black uppercase tracking-wider">{variant.color || "Chưa đặt tên"}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Color config + Sizes */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className={LBL}>Tên màu</label>
                        <input required value={variant.color} onChange={(e) => updateVariant(vIndex, "color", e.target.value)} className={INP} placeholder="VD: Trắng Đỏ" />
                      </div>
                      <div className="w-24 shrink-0">
                        <label className={LBL}>Mã màu</label>
                        <input type="color" value={variant.hexCode} onChange={(e) => updateVariant(vIndex, "hexCode", e.target.value)} className="w-full h-[46px] p-0.5 border border-gray-300 rounded-sm cursor-pointer bg-white" />
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-sm">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
                        <div className="flex items-center gap-2">
                          <Ruler size={14} className="text-black" />
                          <span className="text-[10px] font-bold text-black uppercase tracking-widest">Size & Tồn kho</span>
                        </div>
                        <button type="button" onClick={() => addSize(vIndex)} className="text-[10px] font-bold uppercase tracking-widest border border-black text-black px-3 py-1 rounded-sm hover:bg-black hover:text-white transition-colors">
                          Thêm Size
                        </button>
                      </div>
                      <div className="p-4 space-y-3 max-h-56 overflow-y-auto">
                        {variant.sizes.map((sizeObj, sIndex) => (
                          <div key={sIndex} className="flex items-center gap-3">
                            <input required placeholder="Size" value={sizeObj.size} onChange={(e) => updateSize(vIndex, sIndex, "size", e.target.value)} className="flex-1 bg-transparent border border-gray-300 rounded-sm px-3 py-2 text-sm outline-none focus:border-black transition-colors" />
                            <input required type="number" min="0" placeholder="Kho" value={sizeObj.quantity} onChange={(e) => updateSize(vIndex, sIndex, "quantity", e.target.value)} className="flex-1 bg-transparent border border-gray-300 rounded-sm px-3 py-2 text-sm outline-none focus:border-black transition-colors" />
                            <button type="button" onClick={() => removeSize(vIndex, sIndex)} className="text-gray-400 hover:text-red-500 transition-colors p-1"><XCircle size={18} /></button>
                          </div>
                        ))}
                        {variant.sizes.length === 0 && <p className="text-xs text-red-500 italic">Vui lòng thêm kích thước.</p>}
                      </div>
                    </div>
                  </div>

                  {/* Right: Images */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center justify-between mb-4">
                      <label className={`${LBL} mb-0`}>Hình ảnh ({variant.imagesUI.length}/5)</label>
                      <input type="file" multiple accept="image/*" id={`upload-${vIndex}`} className="hidden" onChange={(e) => handleImageSelect(e, vIndex)} disabled={variant.imagesUI.length >= 5} />
                      <label htmlFor={`upload-${vIndex}`} className={`inline-flex items-center gap-2 px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-colors cursor-pointer border ${variant.imagesUI.length >= 5 ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed" : "bg-white text-black border-black hover:bg-black hover:text-white"}`}>
                        <UploadCloud size={14} /> Chọn ảnh
                      </label>
                    </div>

                    <div className="grid grid-cols-5 gap-3">
                      {variant.imagesUI.map((img, imgIndex) => (
                        <div key={imgIndex} className="relative aspect-square border border-gray-300 bg-white rounded-sm group overflow-hidden">
                          <img src={img.preview} alt="preview" className="w-full h-full object-cover" />
                          <span className={`absolute top-1 left-1 text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-sm ${img.file ? "bg-black text-white" : "bg-gray-200 text-gray-600"}`}>
                            {img.file ? "MỚI" : "ĐÃ LƯU"}
                          </span>
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button type="button" onClick={() => handleRemoveImage(vIndex, imgIndex)} className="w-8 h-8 bg-white text-red-500 rounded-sm flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                      {[...Array(5 - variant.imagesUI.length)].map((_, i) => (
                        <div key={`empty-${i}`} className="aspect-square border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center rounded-sm">
                          <ImagePlus size={20} className="text-gray-300" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {formData.variants.length === 0 && (
              <div className="text-center py-16 border border-dashed border-gray-300 rounded-sm bg-gray-50">
                <Palette size={32} className="text-gray-300 mx-auto mb-4" strokeWidth={1} />
                <p className="text-gray-500 text-sm mb-4 uppercase tracking-widest font-bold">Chưa có màu sắc nào.</p>
                <button type="button" onClick={addVariant} className="text-black font-bold text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-gray-600 transition-colors">
                  Bấm vào đây để thêm
                </button>
              </div>
            )}
          </div>
        </div>
      </form>

      {/* ── Sticky footer ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 px-6 py-4 flex justify-end gap-4 items-center">
        <button type="button" onClick={() => navigate("/admin/products")} className="px-6 py-3 border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors rounded-sm text-xs font-bold uppercase tracking-widest">
          Hủy bỏ
        </button>
        <button onClick={handleSubmit} disabled={loading} className="inline-flex items-center gap-3 px-8 py-3 bg-black text-white rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-gray-800 disabled:opacity-70 transition-colors">
          {loading ? <><Loader2 className="animate-spin" size={16} /> ĐANG XỬ LÝ...</> : <><Save size={16} /> {isEditMode ? "CẬP NHẬT" : "ĐĂNG SẢN PHẨM"}</>}
        </button>
      </div>
    </div>
  );
};

export default AdminProductForm;