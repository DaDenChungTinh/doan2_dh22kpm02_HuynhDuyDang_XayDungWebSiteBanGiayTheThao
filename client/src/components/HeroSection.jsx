import { Link } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

const HeroSection = ({ onBuyNowClick }) => {
	return (
		<div
			className="relative overflow-hidden bg-black font-sans"
			style={{ minHeight: "600px", height: "92vh", maxHeight: "800px" }}>
			{/* ── Background ── */}
			<div className="absolute inset-0 overflow-hidden">
				<img
					src="https://images.unsplash.com/photo-1552346154-21d32810aba3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
					alt="Hero Banner"
					className="absolute inset-0 w-full h-full object-cover opacity-80 animate-[heroZoom_15s_ease_infinite_alternate]"
				/>
				{/* Gradient Đen Tối Giản */}
				<div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
			</div>

			{/* ── Content ── */}
			<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
				<div className="max-w-xl animate-[heroFadeUp_1s_ease_both]">
					{/* Badge */}
					<div className="inline-flex items-center gap-2 border border-white/30 backdrop-blur-sm px-4 py-1.5 mb-8 rounded-sm">
						<Zap
							size={14}
							className="text-white"
							strokeWidth={1.5}
						/>
						<span className="text-xs font-bold tracking-[0.2em] uppercase text-white">
							Bộ Sưu Tập Mới
						</span>
					</div>

					{/* Heading */}
					<h1 className="text-white leading-tight mb-6 text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight">
						Nâng Tầm
						<br />
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">
							Bước Chạy
						</span>
						<br />
						Của Bạn
					</h1>

					{/* Subtext */}
					<p className="text-gray-300 text-base md:text-lg mb-10 leading-relaxed max-w-md font-light">
						Khám phá các mẫu giày thể thao với thiết kế tối giản,
						công nghệ đệm khí tiên tiến. Thoải mái, phong cách và
						định hình cá tính.
					</p>

					{/* Buttons */}
					<div className="flex flex-wrap gap-4 mb-16">
						<button
							onClick={onBuyNowClick}
							className="flex items-center gap-2 bg-white text-black font-bold text-xs uppercase tracking-widest px-8 py-4 hover:bg-gray-200 transition-colors rounded-sm">
							<span>Mua Ngay</span>
							<ArrowRight
								size={16}
								strokeWidth={2}
							/>
						</button>
						<Link
							to="/about"
							className="flex items-center gap-2 border border-white/50 text-white font-bold text-xs uppercase tracking-widest px-8 py-4 hover:bg-white/10 transition-colors rounded-sm">
							Tìm Hiểu Thêm
						</Link>
					</div>

					{/* Stats */}
					<div className="flex items-center gap-10">
						{[
							{ num: "500+", label: "Mẫu giày" },
							{ num: "50K+", label: "Khách hàng" },
							{ num: "4.9/5", label: "Đánh giá" },
						].map((s, i) => (
							<div
								key={i}
								className="flex flex-col border-l-2 border-white/20 pl-4">
								<span className="text-white font-bold text-xl md:text-2xl leading-none mb-1">
									{s.num}
								</span>
								<span className="text-gray-400 text-xs uppercase tracking-widest font-semibold">
									{s.label}
								</span>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* ── Scroll hint ── */}
			<div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
				<span className="text-[9px] font-bold tracking-[0.3em] uppercase text-gray-400">
					Cuộn xuống
				</span>
				<div className="w-px h-10 bg-gradient-to-b from-gray-400 to-transparent animate-pulse" />
			</div>

			<style>{`
        @keyframes heroZoom {
          from { transform: scale(1); }
          to   { transform: scale(1.1); }
        }
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
		</div>
	);
};

export default HeroSection;
