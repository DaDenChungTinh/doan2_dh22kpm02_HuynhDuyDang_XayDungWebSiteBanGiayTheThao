import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiGetAdminProducts, apiDeleteProduct, apiUpdateProduct, apiGetAllCategoriesAdmin, apiGetAllBrandsAdmin } from "../../api/admin";
import Pagination from "../../components/Pagination";
import { Loader2, Plus, Edit, Trash2, Search, Filter, Eye, EyeOff, ChevronDown, Package } from "lucide-react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

const INP = "w-full bg-transparent border border-gray-300 rounded-sm px-4 py-3 text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCat, setFilterCat] = useState("");
  const [filterBrand, setFilterBrand] = useState("");

  useEffect(() => {
    Promise.all([apiGetAllCategoriesAdmin(), apiGetAllBrandsAdmin()]).then(([catRes, brandRes]) => {
      if (catRes.success) setCategories(catRes.result);
      if (brandRes.success) setBrands(brandRes.result);
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchProducts(), 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line
  }, [page, searchTerm, filterCat, filterBrand]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 8, keyword: searchTerm, ...(filterCat && { category: filterCat }), ...(filterBrand && { brand: filterBrand }) };
      const res = await apiGetAdminProducts(params);
      if (res.success) { setProducts(res.result.products); setTotalPages(res.result.pages); }
    } catch (error) { toast.error("Lỗi lấy danh sách sản phẩm"); } 
    finally { setLoading(false); }
  };

  const handleTogglePublish = async (product) => {
    try {
      const res = await apiUpdateProduct(product._id, { isPublished: !product.isPublished });
      if (res.success) {
        toast.success(product.isPublished ? "Đã ẩn sản phẩm" : "Đã hiển thị sản phẩm");
        setProducts(products.map((p) => p._id === product._id ? { ...p, isPublished: !p.isPublished } : p));
      }
    } catch (error) { toast.error("Lỗi cập nhật trạng thái"); }
  };

  const handleDelete = async (id, name) => {
    const result = await Swal.fire({
      title: "XÓA SẢN PHẨM?", text: `${name} sẽ bị xóa vĩnh viễn khỏi hệ thống!`, icon: "warning",
      showCancelButton: true, confirmButtonColor: "#ef4444", cancelButtonColor: "#9ca3af", confirmButtonText: "XÓA", cancelButtonText: "HỦY",
      customClass: { popup: "rounded-sm", confirmButton: "rounded-sm font-bold uppercase tracking-widest", cancelButton: "rounded-sm font-bold uppercase tracking-widest" },
    });
    if (result.isConfirmed) {
      try {
        const res = await apiDeleteProduct(id);
        if (res.success) {
          toast.success("Xóa thành công");
          setProducts(products.filter((p) => p._id !== id));
          if (products.length === 1 && page > 1) setPage(page - 1);
        }
      } catch (error) { toast.error("Xóa thất bại"); }
    }
  };

  const fmt = (n) => new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(n);

  return (
    <div className="font-sans animate-[fadeUp_0.4s_ease_both] h-full flex flex-col">
      <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }`}</style>
      
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 shrink-0">
        <h2 className="text-2xl font-black text-black uppercase tracking-widest">Sản Phẩm</h2>
        <Link to="/admin/products/new" className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors">
          <Plus size={16} /> Thêm sản phẩm
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-sm flex flex-col flex-1 overflow-hidden">
        
        {/* ── Filters ── */}
        <div className="px-6 py-5 border-b border-gray-200 flex flex-col md:flex-row gap-4 bg-gray-50 shrink-0">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input type="text" placeholder="Tìm tên sản phẩm..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }} className={`${INP} pl-11`} />
          </div>
          <div className="relative w-full md:w-56">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <select value={filterCat} onChange={(e) => { setFilterCat(e.target.value); setPage(1); }} className={`${INP} appearance-none pl-11 pr-8 cursor-pointer`}>
              <option value="">Tất cả danh mục</option>
              {categories.filter((c) => !c.parentId).map((parent) => (
                <React.Fragment key={parent._id}>
                  <option value={parent._id} className="font-bold">{parent.name}</option>
                  {categories.filter((child) => child.parentId === parent._id).map((child) => (
                    <option key={child._id} value={child._id}>&nbsp;&nbsp;— {child.name}</option>
                  ))}
                </React.Fragment>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative w-full md:w-56">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <select value={filterBrand} onChange={(e) => { setFilterBrand(e.target.value); setPage(1); }} className={`${INP} appearance-none pl-11 pr-8 cursor-pointer`}>
              <option value="">Tất cả thương hiệu</option>
              {brands.map((b) => <option key={b._id} value={b._id}>{b.name}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* ── Table ── */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-gray-200">
                {["Sản phẩm", "Danh mục / Hãng", "Giá bán", "Trạng thái", ""].map((h, i) => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 ${i === 3 ? "text-center" : i === 4 ? "text-right" : ""}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan="5" className="text-center py-20"><Loader2 className="animate-spin inline text-black" size={28} /></td></tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-20">
                    <Package size={32} className="text-gray-200 mx-auto mb-3" strokeWidth={1} />
                    <p className="text-gray-400 text-sm">Không tìm thấy sản phẩm nào.</p>
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product._id} className={`hover:bg-gray-50 transition-colors group ${!product.isPublished ? "opacity-60" : ""}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 border border-gray-200 bg-gray-50 shrink-0 rounded-sm overflow-hidden">
                          <img src={product.variants?.[0]?.images[0] || "https://placehold.co/100x100?text=—"} alt="img" className="w-full h-full object-cover mix-blend-multiply" />
                        </div>
                        <div>
                          <p className={`font-bold uppercase tracking-wide text-sm w-48 truncate ${!product.isPublished ? "text-gray-500 line-through" : "text-black"}`} title={product.name}>{product.name}</p>
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">{product.variants?.length || 0} phiên bản</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-black font-bold uppercase tracking-wide text-xs">{product.category?.name || "N/A"}</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{product.brand?.name || "N/A"}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-black text-black">{fmt(product.price)}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest ${product.isPublished ? "bg-black text-white" : "bg-gray-200 text-gray-500"}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${product.isPublished ? "bg-white" : "bg-gray-400"}`} />
                        {product.isPublished ? "Đang hiện" : "Đã ẩn"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleTogglePublish(product)} title={product.isPublished ? "Ẩn sản phẩm" : "Hiện lại"}
                          className="p-2 border border-gray-300 text-gray-600 hover:border-black hover:text-black rounded-sm transition-colors">
                          {product.isPublished ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                        <Link to={`/admin/products/edit/${product.slug}`} className="p-2 border border-gray-300 text-gray-600 hover:border-black hover:text-black rounded-sm transition-colors">
                          <Edit size={14} />
                        </Link>
                        <button onClick={() => handleDelete(product._id, product.name)} className="p-2 border border-red-200 text-red-500 hover:bg-red-50 hover:border-red-300 rounded-sm transition-colors">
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

        {/* ── Pagination ── */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 shrink-0">
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;