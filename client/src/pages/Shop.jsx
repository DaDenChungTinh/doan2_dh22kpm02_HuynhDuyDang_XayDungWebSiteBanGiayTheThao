import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { apiGetBrands } from "../api/brand";
import { apiGetCategories, apiGetProducts } from "../api/product";
import Pagination from "../components/Pagination";
import ProductCard from "../components/ProductCard";

// ─── Icons (Tối giản hóa) ────────────────────────────────────────────────────────
const IconFilter = () => (
	<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
		<line x1="4" y1="21" x2="4" y2="14" />
		<line x1="4" y1="10" x2="4" y2="3" />
		<line x1="12" y1="21" x2="12" y2="12" />
		<line x1="12" y1="8" x2="12" y2="3" />
		<line x1="20" y1="21" x2="20" y2="16" />
		<line x1="20" y1="12" x2="20" y2="3" />
		<line x1="1" y1="14" x2="7" y2="14" />
		<line x1="9" y1="8" x2="15" y2="8" />
		<line x1="17" y1="16" x2="23" y2="16" />
	</svg>
);
const IconX = ({ size = 16 }) => (
	<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
		<line x1="18" y1="6" x2="6" y2="18" />
		<line x1="6" y1="6" x2="18" y2="18" />
	</svg>
);
const IconCheck = () => (
	<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
		<polyline points="20 6 9 17 4 12" />
	</svg>
);
const IconSpinner = () => (
	<svg className="animate-spin" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
		<circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
		<path d="M12 2a10 10 0 0 1 10 10" stroke="black" />
	</svg>
);

// ─── Price Ranges ─────────────────────────────────────────────────────────────
const PRICE_RANGES = [
	{ id: "all", label: "Tất cả mức giá", min: "", max: "" },
	{ id: "under_1m", label: "Dưới 1.000.000đ", min: "", max: 1000000 },
	{ id: "1m_2m", label: "1.000.000đ – 2.000.000đ", min: 1000000, max: 2000000 },
	{ id: "2m_5m", label: "2.000.000đ – 5.000.000đ", min: 2000000, max: 5000000 },
	{ id: "above_5m", label: "Trên 5.000.000đ", min: 5000000, max: "" },
];

// ─── Reusable Section Header ──────────────────────────────────────────────────
const SectionLabel = ({ children }) => (
	<h3 className="text-sm font-semibold text-black uppercase tracking-wider mb-4 mt-8 first:mt-0">
		{children}
	</h3>
);

// ═════════════════════════════════════════════════════════════════════════════
const Shop = () => {
	const [searchParams, setSearchParams] = useSearchParams();

	const [products, setProducts] = useState([]);
	const [categories, setCategories] = useState([]);
	const [brands, setBrands] = useState([]);
	const [loading, setLoading] = useState(true);

	const [filter, setFilter] = useState({
		category: searchParams.get("category") || "",
		brand: searchParams.get("brand") ? searchParams.get("brand").split(",") : [],
		sort: searchParams.get("sort") || "newest",
		minPrice: searchParams.get("minPrice") || "",
		maxPrice: searchParams.get("maxPrice") || "",
	});

	const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
	const [totalPages, setTotalPages] = useState(0);
	const [priceRange, setPriceRange] = useState({
		min: searchParams.get("minPrice") || "",
		max: searchParams.get("maxPrice") || "",
	});
	const [sidebarOpen, setSidebarOpen] = useState(false);

	// ── Sync from URL ─────────────────────────────────────────────────────────
	useEffect(() => {
		const categoryParam = searchParams.get("category") || "";
		const brandParam = searchParams.get("brand");
		const brandArray = brandParam ? brandParam.split(",") : [];
		const sortParam = searchParams.get("sort") || "newest";
		const minParam = searchParams.get("minPrice") || "";
		const maxParam = searchParams.get("maxPrice") || "";
		const pageParam = Number(searchParams.get("page")) || 1;

		setFilter({
			category: categoryParam,
			brand: brandArray,
			sort: sortParam,
			minPrice: minParam,
			maxPrice: maxParam,
		});
		setPage(pageParam);
		setPriceRange({ min: minParam, max: maxParam });
	}, [searchParams]);

	useEffect(() => {
		fetchData();
	}, [filter, page]); // eslint-disable-line

	// ── Fetch ─────────────────────────────────────────────────────────────────
	const fetchData = async () => {
		setLoading(true);
		if (page > 1) window.scrollTo({ top: 0, behavior: "smooth" });
		try {
			const params = {
				page,
				limit: 9,
				sort: filter.sort,
				...(filter.category && { category: filter.category }),
				...(filter.brand.length > 0 && { brand: filter.brand.join(",") }),
				...(filter.minPrice && { minPrice: filter.minPrice }),
				...(filter.maxPrice && { maxPrice: filter.maxPrice }),
			};
			const [resProd, resCat, resBrand] = await Promise.all([
				apiGetProducts(params),
				apiGetCategories(),
				apiGetBrands(),
			]);
			if (resProd.success) {
				setProducts(resProd.result.products);
				setTotalPages(resProd.result.pages);
			}
			if (resCat.success) setCategories(resCat.result);
			if (resBrand.success) setBrands(resBrand.result);
		} catch (e) {
			console.error(e);
		} finally {
			setLoading(false);
		}
	};

	// ── URL helpers ───────────────────────────────────────────────────────────
	const updateParams = (nf) => {
		const p = new URLSearchParams(searchParams);
		nf.category ? p.set("category", nf.category) : p.delete("category");
		nf.brand?.length > 0 ? p.set("brand", nf.brand.join(",")) : p.delete("brand");
		if (nf.sort) p.set("sort", nf.sort);
		nf.minPrice ? p.set("minPrice", nf.minPrice) : p.delete("minPrice");
		nf.maxPrice ? p.set("maxPrice", nf.maxPrice) : p.delete("maxPrice");
		p.set("page", "1");
		setSearchParams(p);
	};

	const handleCategoryChange = (slug) => updateParams({ ...filter, category: filter.category === slug ? "" : slug });
	const handleBrandToggle = (slug) => {
		const isSel = filter.brand.includes(slug);
		updateParams({
			...filter,
			brand: isSel ? filter.brand.filter((s) => s !== slug) : [...filter.brand, slug],
		});
	};
	const handlePresetPrice = (min, max) => updateParams({ ...filter, minPrice: min, maxPrice: max });
	const handlePageChange = (np) => {
		const p = new URLSearchParams(searchParams);
		p.set("page", np);
		setSearchParams(p);
	};
	const handleSortChange = (e) => updateParams({ ...filter, sort: e.target.value });
	const handleResetFilter = () => setSearchParams({});

	useEffect(() => {
		const t = setTimeout(() => {
			if (String(priceRange.min) !== String(filter.minPrice) || String(priceRange.max) !== String(filter.maxPrice))
				updateParams({ ...filter, minPrice: priceRange.min, maxPrice: priceRange.max });
		}, 500);
		return () => clearTimeout(t);
	}, [priceRange]); // eslint-disable-line

	const handleManualPriceChange = (e) => {
		const { name, value } = e.target;
		setPriceRange((prev) => ({ ...prev, [name]: value }));
	};
	const isRangeActive = (min, max) => String(filter.minPrice) === String(min) && String(filter.maxPrice) === String(max);

	const hasActiveFilters = filter.category || filter.brand.length > 0 || filter.minPrice || filter.maxPrice;

	// ── Sidebar content ────────────────────────────────────────────────────────
	const renderSidebarContent = () => (
		<div className="pb-10">
			{/* Danh mục */}
			<div>
				<SectionLabel>Danh mục</SectionLabel>
				<ul className="space-y-3">
					{[{ slug: "", name: "Tất cả sản phẩm" }, ...categories].map((cat) => {
						const active = filter.category === cat.slug;
						return (
							<li
								key={cat._id || "all"}
								onClick={() => handleCategoryChange(cat.slug)}
								className={`cursor-pointer text-sm transition-colors duration-200 ${
									active ? "font-bold text-black" : "text-gray-500 hover:text-black"
								}`}
							>
								{cat.name}
							</li>
						);
					})}
				</ul>
			</div>

			{/* Thương hiệu */}
			<div className="mt-10 border-t border-gray-100 pt-8">
				<SectionLabel>Thương hiệu</SectionLabel>
				<div className="space-y-3">
					{brands.map((brand) => {
						const checked = filter.brand.includes(brand.slug);
						return (
							<label key={brand._id} className="flex items-center gap-3 cursor-pointer group">
								<div className={`w-4 h-4 border flex items-center justify-center transition-colors ${
									checked ? "bg-black border-black text-white" : "border-gray-300 group-hover:border-black"
								}`}>
									<input type="checkbox" className="hidden" checked={checked} onChange={() => handleBrandToggle(brand.slug)} />
									{checked && <IconCheck />}
								</div>
								<span className={`text-sm ${checked ? "font-medium text-black" : "text-gray-600 group-hover:text-black"}`}>
									{brand.name}
								</span>
							</label>
						);
					})}
				</div>
			</div>

			{/* Khoảng giá */}
			<div className="mt-10 border-t border-gray-100 pt-8">
				<SectionLabel>Mức giá</SectionLabel>
				<div className="space-y-3 mb-6">
					{PRICE_RANGES.map((range) => {
						const active = isRangeActive(range.min, range.max);
						return (
							<label key={range.id} onClick={() => handlePresetPrice(range.min, range.max)} className="flex items-center gap-3 cursor-pointer group">
								<div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
									active ? "border-black" : "border-gray-300 group-hover:border-black"
								}`}>
									{active && <div className="w-2 h-2 rounded-full bg-black" />}
								</div>
								<span className={`text-sm ${active ? "font-medium text-black" : "text-gray-600 group-hover:text-black"}`}>
									{range.label}
								</span>
							</label>
						);
					})}
				</div>
				<div className="flex items-center gap-2">
					<input
						name="min" type="number" value={priceRange.min} onChange={handleManualPriceChange} placeholder="Từ (đ)"
						className="w-full border-b border-gray-300 px-2 py-1 text-sm text-black placeholder-gray-400 focus:outline-none focus:border-black transition-colors bg-transparent rounded-none"
					/>
					<span className="text-gray-400">-</span>
					<input
						name="max" type="number" value={priceRange.max} onChange={handleManualPriceChange} placeholder="Đến (đ)"
						className="w-full border-b border-gray-300 px-2 py-1 text-sm text-black placeholder-gray-400 focus:outline-none focus:border-black transition-colors bg-transparent rounded-none"
					/>
				</div>
			</div>
		</div>
	);

	// ─────────────────────────────────────────────────────────────────────────
	return (
		<div className="bg-white min-h-screen font-sans">
			
			{/* ── Page Header (Minimalist) ── */}
			<div className="pt-16 pb-12 border-b border-gray-200 text-center">
				<h1 className="text-3xl md:text-4xl font-bold text-black uppercase tracking-widest">Sản Phẩm</h1>
			</div>

			{/* ── Main Layout ──────────────────────────────────────────────── */}
			<div className="max-w-7xl mx-auto px-4 py-8 lg:py-12 flex gap-12">
				
				{/* ── Desktop Sidebar ───────────────────────────────────────── */}
				<aside className="hidden lg:block w-56 shrink-0 sticky top-8 h-fit">
					<div className="flex items-center justify-between mb-8">
						<h2 className="text-lg font-bold uppercase tracking-widest flex items-center gap-2">
							<IconFilter /> Bộ lọc
						</h2>
					</div>
					{renderSidebarContent()}
				</aside>

				{/* ── Mobile Sidebar Overlay ───────────────────────────────── */}
				{sidebarOpen && (
					<div className="lg:hidden fixed inset-0 z-50 flex">
						<div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
						<div className="w-[85%] max-w-sm bg-white h-full overflow-y-auto p-6 shadow-xl">
							<div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
								<h2 className="text-lg font-bold uppercase tracking-widest">Bộ lọc</h2>
								<button onClick={() => setSidebarOpen(false)} className="text-gray-500 hover:text-black">
									<IconX size={24} />
								</button>
							</div>
							{renderSidebarContent()}
						</div>
					</div>
				)}

				{/* ── Main Content ──────────────────────────────────────────── */}
				<main className="flex-1 min-w-0">
					
					{/* ── Top Bar (Sort & Mobile Filter Toggle) ── */}
					<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
						<button onClick={() => setSidebarOpen(true)} className="lg:hidden flex items-center gap-2 text-sm font-bold uppercase border border-gray-200 px-4 py-2 hover:border-black transition-colors">
							<IconFilter /> Bộ lọc
						</button>

						<div className="text-sm text-gray-500 hidden sm:block">
							{loading ? "Đang tải..." : `Hiển thị ${products.length} kết quả`}
						</div>

						{/* Đưa phần Sắp xếp lên Top Bar */}
						<div className="flex items-center gap-3 ml-auto w-full sm:w-auto">
							<span className="text-sm text-gray-500 uppercase tracking-wider text-xs font-semibold hidden sm:inline-block">Sắp xếp:</span>
							<select 
								value={filter.sort} 
								onChange={handleSortChange}
								className="text-sm border-b border-gray-300 py-1 pr-6 focus:outline-none focus:border-black bg-transparent cursor-pointer font-medium w-full sm:w-auto"
							>
								<option value="newest">Mới nhất</option>
								<option value="price_asc">Giá: Thấp → Cao</option>
								<option value="price_desc">Giá: Cao → Thấp</option>
								<option value="rating">Đánh giá cao nhất</option>
							</select>
						</div>
					</div>

					{/* ── Active Filter Tags ────────────────────────────────── */}
					{hasActiveFilters && (
						<div className="mb-8 flex flex-wrap items-center gap-2">
							{filter.category && (
								<span className="inline-flex items-center gap-2 bg-gray-100 text-black text-xs px-3 py-1.5 rounded-sm">
									{categories.find((c) => c._id === filter.category)?.name || categories.find((c) => c.slug === filter.category)?.name || "Danh mục"}
									<button onClick={() => handleCategoryChange(filter.category)} className="hover:text-red-500">
										<IconX size={12} />
									</button>
								</span>
							)}
							
							{filter.brand.map((bSlug) => (
								<span key={bSlug} className="inline-flex items-center gap-2 bg-gray-100 text-black text-xs px-3 py-1.5 rounded-sm">
									{brands.find((b) => b.slug === bSlug)?.name || "Brand"}
									<button onClick={() => handleBrandToggle(bSlug)} className="hover:text-red-500">
										<IconX size={12} />
									</button>
								</span>
							))}
							
							{(filter.minPrice || filter.maxPrice) && (
								<span className="inline-flex items-center gap-2 bg-gray-100 text-black text-xs px-3 py-1.5 rounded-sm">
									{`${filter.minPrice ? new Intl.NumberFormat("vi-VN").format(filter.minPrice) : "0"}đ - ${filter.maxPrice ? new Intl.NumberFormat("vi-VN").format(filter.maxPrice) : "∞"}đ`}
									<button onClick={() => handlePresetPrice("", "")} className="hover:text-red-500">
										<IconX size={12} />
									</button>
								</span>
							)}
							
							<button onClick={handleResetFilter} className="text-xs text-gray-500 hover:text-black underline ml-2">
								Xóa tất cả
							</button>
						</div>
					)}

					{/* ── Grid & Loading ───────────────────────────────────────────── */}
					{loading ? (
						<div className="flex flex-col items-center justify-center py-32 gap-4">
							<IconSpinner />
						</div>
					) : products.length > 0 ? (
						<>
							<div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-12">
								{products.map((p) => (
									<ProductCard key={p._id} product={p} />
								))}
							</div>

							<div className="mt-16 border-t border-gray-100 pt-8">
								<Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
							</div>
						</>
					) : (
						<div className="flex flex-col items-center justify-center py-32 text-center">
							<p className="text-xl font-medium text-black mb-2">Không tìm thấy sản phẩm</p>
							<p className="text-gray-500 mb-6">Thử điều chỉnh bộ lọc để tìm kiếm nhiều kết quả hơn.</p>
							<button onClick={handleResetFilter} className="bg-black text-white px-6 py-3 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors">
								XÓA BỘ LỌC
							</button>
						</div>
					)}
				</main>
			</div>
		</div>
	);
};

export default Shop;