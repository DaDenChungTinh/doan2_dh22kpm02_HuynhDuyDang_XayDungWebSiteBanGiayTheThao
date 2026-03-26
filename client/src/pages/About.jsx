import { Award, Users, Smile, TrendingUp, ArrowRight } from "lucide-react";

const STATS = [
	{ icon: Award, num: "10+", label: "Năm kinh nghiệm" },
	{ icon: Users, num: "50K+", label: "Khách hàng" },
	{ icon: Smile, num: "99%", label: "Hài lòng" },
	{ icon: TrendingUp, num: "100+", label: "Đối tác" },
];

const VALUES = [
	{
		title: "Chính hãng 100%",
		desc: "Mọi sản phẩm đều được nhập khẩu trực tiếp từ nhà phân phối chính thức.",
	},
	{
		title: "Đổi trả dễ dàng",
		desc: "30 ngày đổi trả không cần lý do — mua sắm không lo rủi ro.",
	},
	{
		title: "Tư vấn tận tâm",
		desc: "Đội ngũ chuyên gia giày sẵn sàng hỗ trợ bạn chọn đúng size và model.",
	},
	{
		title: "Giao hàng nhanh",
		desc: "Giao hàng toàn quốc trong 24h — đặt hôm nay, nhận ngày mai.",
	},
];

const About = () => (
	<div className="bg-white font-sans min-h-screen">
		{/* ── Hero Banner ── */}
		<div className="relative overflow-hidden h-[400px] md:h-[500px] bg-black">
			<img
				src="https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=2000&auto=format&fit=crop&q=80"
				alt="About Banner"
				className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay animate-[abZoom_15s_ease_infinite_alternate]"
			/>
			<div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

			<div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center">
				<p className="text-xs font-bold tracking-[0.4em] uppercase text-gray-400 mb-4 animate-[fadeUp_0.6s_ease_both]">
					ShoesStore
				</p>
				<h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-widest mb-6 animate-[fadeUp_0.6s_0.1s_ease_both]">
					Về Chúng Tôi
				</h1>
				<p className="text-gray-300 text-sm md:text-base max-w-lg mx-auto font-light leading-relaxed animate-[fadeUp_0.6s_0.2s_ease_both]">
					Định hình phong cách, nâng bước đam mê. Hành trình mang đến
					những đôi giày chất lượng cao nhất cho người Việt.
				</p>
			</div>
		</div>

		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			{/* ── Our Story ── */}
			<div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20 py-20 md:py-32 border-b border-gray-200">
				<div className="w-full md:w-1/2 relative">
					<div className="rounded-sm overflow-hidden bg-gray-100 aspect-[4/5] relative">
						<img
							src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
							alt="Our Story"
							className="absolute inset-0 w-full h-full object-cover"
						/>
					</div>
					<div className="absolute -bottom-6 -right-6 bg-black text-white rounded-sm px-8 py-6 hidden md:block border border-gray-800">
						<p className="text-3xl font-black tracking-wider">
							2026
						</p>
						<p className="text-xs uppercase tracking-widest text-gray-400 mt-1">
							Năm thành lập
						</p>
					</div>
				</div>

				<div className="w-full md:w-1/2">
					<p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-500 mb-4">
						Câu chuyện
					</p>
					<h2 className="text-3xl md:text-4xl font-black text-black uppercase tracking-wider leading-tight mb-8">
						Không chỉ bán giày,
						<br />
						chúng tôi bán phong cách.
					</h2>
					<div className="space-y-6 text-gray-500 text-sm leading-relaxed mb-10">
						<p>
							Được thành lập vào năm 2026, ShoesStore bắt đầu với
							một sứ mệnh đơn giản: Cung cấp những đôi giày thể
							thao chất lượng cao nhất với mức giá hợp lý nhất cho
							người Việt.
						</p>
						<p>
							Chúng tôi tin rằng một đôi giày tốt sẽ đưa bạn đến
							những nơi tuyệt vời. Đội ngũ luôn nỗ lực tìm kiếm
							những mẫu mã mới nhất, công nghệ êm ái nhất để phục
							vụ đam mê của bạn.
						</p>
					</div>
					<a
						href="/shop"
						className="inline-flex items-center gap-3 bg-black text-white text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-sm hover:bg-gray-800 transition-colors">
						Khám phá ngay <ArrowRight size={16} />
					</a>
				</div>
			</div>

			{/* ── Stats ── */}
			<div className="py-20 border-b border-gray-200">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
					{STATS.map(({ icon: Icon, num, label }, i) => (
						<div
							key={i}
							className="flex flex-col items-center text-center p-6">
							<Icon
								size={28}
								strokeWidth={1.5}
								className="text-black mb-6"
							/>
							<p className="text-4xl font-black text-black tracking-tight mb-2">
								{num}
							</p>
							<p className="text-xs font-bold uppercase tracking-widest text-gray-500">
								{label}
							</p>
						</div>
					))}
				</div>
			</div>

			{/* ── Values ── */}
			<div className="py-20 md:py-32">
				<div className="text-center mb-16">
					<p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-500 mb-4">
						Cam kết
					</p>
					<h2 className="text-3xl font-black text-black uppercase tracking-wider">
						Tại sao chọn ShoesStore?
					</h2>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					{VALUES.map(({ title, desc }, i) => (
						<div
							key={i}
							className="p-8 border border-gray-200 rounded-sm hover:border-black transition-colors duration-300 group">
							<div className="w-10 h-10 bg-gray-100 flex items-center justify-center mb-6 rounded-sm group-hover:bg-black group-hover:text-white transition-colors">
								<span className="text-sm font-black">
									{String(i + 1).padStart(2, "0")}
								</span>
							</div>
							<h3 className="text-base font-bold text-black uppercase tracking-wide mb-3">
								{title}
							</h3>
							<p className="text-gray-500 text-sm leading-relaxed">
								{desc}
							</p>
						</div>
					))}
				</div>
			</div>
		</div>

		<style>{`
      @keyframes abZoom {
        from { transform: scale(1); }
        to   { transform: scale(1.08); }
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(20px); }
        to   { opacity: 1; transform: translateY(0); }
      }
    `}</style>
	</div>
);

export default About;
