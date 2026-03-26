import {
	Headphones,
	Loader2,
	RefreshCw,
	ShieldCheck,
	Truck,
	ArrowRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { apiGetProducts } from "../api/product";

import CategorySection from "../components/CategorySection";
import HeroSection from "../components/HeroSection";
import ProductCard from "../components/ProductCard";

const Home = () => {
	const [newProducts, setNewProducts] = useState([]);
	const [bestSellers, setBestSellers] = useState([]);
	const [loading, setLoading] = useState(true);

	const productSectionRef = useRef(null);

	useEffect(() => {
		loadData();
	}, []);

	const loadData = async () => {
		try {
			setLoading(true);
			const [newRes, bestRes] = await Promise.all([
				apiGetProducts({ limit: 8, sort: "newest" }),
				apiGetProducts({ limit: 4, sort: "rating" }),
			]);
			if (newRes.success) setNewProducts(newRes.result.products);
			if (bestRes.success) setBestSellers(bestRes.result.products);
		} catch (error) {
			console.error("Lỗi tải dữ liệu Home:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleScrollToShop = () => {
		productSectionRef.current?.scrollIntoView({ behavior: "smooth" });
	};

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-white font-sans">
				<Loader2
					className="w-10 h-10 text-black animate-spin"
					strokeWidth={1.5}
				/>
			</div>
		);
	}

	return (
		<div className="bg-white min-h-screen font-sans">
			{/* 1. HERO SECTION */}
			<HeroSection onBuyNowClick={handleScrollToShop} />

			{/* 2. POLICY BAR (Dịch vụ) */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-12 sm:-mt-16 mb-20">
				<div className="bg-white border border-gray-200 rounded-sm shadow-xl shadow-black/5 p-6 md:p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
					<ServiceItem
						icon={
							<Truck
								size={28}
								strokeWidth={1}
							/>
						}
						title="Miễn phí vận chuyển"
						desc="Cho đơn hàng > 2tr"
					/>
					<ServiceItem
						icon={
							<ShieldCheck
								size={28}
								strokeWidth={1}
							/>
						}
						title="Cam kết chính hãng"
						desc="Bồi hoàn 111% nếu fake"
					/>
					<ServiceItem
						icon={
							<RefreshCw
								size={28}
								strokeWidth={1}
							/>
						}
						title="Đổi trả 30 ngày"
						desc="Thủ tục đơn giản"
					/>
					<ServiceItem
						icon={
							<Headphones
								size={28}
								strokeWidth={1}
							/>
						}
						title="Hỗ trợ 24/7"
						desc="Hotline: 1900 1234"
					/>
				</div>
			</div>

			<main className="space-y-24 pb-24">
				{/* 3. CATEGORY SECTION */}
				<CategorySection />

				{/* 4. NEW ARRIVALS */}
				<div
					ref={productSectionRef}
					className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<SectionHeader
						title="Hàng Mới Về"
						subtitle="Những mẫu sneakers hot nhất vừa cập bến"
					/>

					<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-12 mt-12">
						{newProducts.map((product) => (
							<ProductCard
								key={product._id}
								product={product}
							/>
						))}
					</div>

					<div className="text-center mt-16">
						<Link
							to="/shop?sort=newest"
							className="inline-flex items-center gap-3 px-10 py-4 border border-black text-xs font-bold uppercase tracking-widest text-black hover:bg-black hover:text-white transition-colors rounded-sm">
							Xem tất cả sản phẩm mới <ArrowRight size={16} />
						</Link>
					</div>
				</div>

				{/* 5. PROMO BANNER */}
				<div className="relative py-32 bg-black flex items-center justify-center">
					<div className="absolute inset-0 overflow-hidden">
						<img
							src="https://images.unsplash.com/photo-1556906781-9a412961d289?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
							alt="Banner Promo"
							className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
						/>
					</div>
					<div className="relative max-w-3xl mx-auto px-4 text-center">
						<p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-300 mb-4">
							Bộ sưu tập mùa hè
						</p>
						<h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-widest mb-6 leading-tight">
							Giảm giá lên đến{" "}
							<span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
								50%
							</span>
						</h2>
						<p className="text-gray-400 text-sm md:text-base font-light mb-10">
							Cơ hội sở hữu những mẫu giày thời thượng nhất với
							mức giá không thể tốt hơn.
						</p>
						<Link
							to="/shop"
							className="inline-flex items-center gap-3 px-10 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors rounded-sm">
							Săn Deal Ngay <ArrowRight size={16} />
						</Link>
					</div>
				</div>

				{/* 6. BEST SELLERS */}
				{bestSellers.length > 0 && (
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<SectionHeader
							title="Bán Chạy Nhất"
							subtitle="Được cộng đồng yêu thích và lựa chọn nhiều nhất"
						/>
						<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-12 mt-12">
							{bestSellers.map((product) => (
								<ProductCard
									key={product._id}
									product={product}
								/>
							))}
						</div>
					</div>
				)}
			</main>
		</div>
	);
};

// --- Sub Components ---
const SectionHeader = ({ title, subtitle }) => (
	<div className="text-center mb-12">
		<h2 className="text-3xl md:text-4xl font-black text-black uppercase tracking-widest">
			{title}
		</h2>
		{subtitle && (
			<p className="text-sm text-gray-500 mt-4 uppercase tracking-widest font-semibold">
				{subtitle}
			</p>
		)}
	</div>
);

const ServiceItem = ({ icon, title, desc }) => (
	<div className="flex flex-col items-center text-center group">
		<div className="text-black bg-gray-50 p-4 rounded-sm mb-4 group-hover:bg-black group-hover:text-white transition-colors duration-300">
			{icon}
		</div>
		<h3 className="text-sm font-bold text-black uppercase tracking-wider mb-1">
			{title}
		</h3>
		<p className="text-xs text-gray-500">{desc}</p>
	</div>
);

export default Home;
