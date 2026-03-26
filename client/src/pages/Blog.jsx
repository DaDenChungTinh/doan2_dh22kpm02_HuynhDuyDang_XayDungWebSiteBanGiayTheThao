import { Calendar, User, ArrowRight, ArrowUpRight } from "lucide-react";

const MOCK_BLOGS = [
	{
		id: 1,
		title: 'Mizuno "Blazing Flair" Pack: Khi Sắc Trắng Giao...',
		excerpt:
			"Không để anh em chờ đợi lâu, Mizuno đã chính thức khai xuân 2026 bằng...",
		image: "https://cdn.hstatic.net/files/200000278317/article/mizuno-blazing-flair-pack-2026-4_9d5e9786ce5a49b2b31a2f89a215f377_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/mizuno-blazing-flair-pack-2026",
		date: "20/05/2026",
		author: "Admin",
	},
	{
		id: 2,
		title: "Puma Light Up Pack: Thắp sáng sân cỏ với bộ sưu...",
		excerpt:
			"Thiết kế tối ưu cho cấu trúc bàn chân nữ (Women's Fit). Điểm khác biệt cốt...",
		image: "https://cdn.hstatic.net/files/200000278317/article/ht-up-pack-thap-sang-san-co-voi-bo-suu-tap-dac-quyen-danh-cho-phu-nu-1_e420ce8bc64f4253ab75dcda36af7b08_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/puma-light-up-pack-thap-sang-san-co-voi-bo-suu-tap-dac-quyen-danh-cho-phu-nu",
		date: "18/05/2026",
		author: "Admin",
	},
	{
		id: 3,
		title: "Nike Tiempo Maestro 2026: Đối đầu rực rỡ giữ...",
		excerpt:
			'Không để người chơi chờ lâu, NIKE tiếp tục tung "cú đúp" phối màu cho...',
		image: "https://cdn.hstatic.net/files/200000278317/article/nike-tiempo-maestro-2026-doi-dau-ruc-ro-giua-attack-va-black-pack-1_4bd9cd1bd1e1410cbe49f7a3c3ad080b_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/nike-tiempo-maestro-2026-doi-dau-ruc-ro-giua-attack-va-black-pack",
		date: "15/05/2026",
		author: "Shoe Expert",
	},
	{
		id: 4,
		title: "Vinicius Jr. x Nike Mercurial Vapor 16 Elite:...",
		excerpt:
			'Bước ngoặt từ "Đại sứ" đến "Biểu tượng Signature" — không phải...',
		image: "https://cdn.hstatic.net/files/200000278317/article/vini-jr-nike-mercurial-vapor-16-elite-1_c424a72ba06d4854bcc79d4247923433_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/vini-jr-nike-mercurial-vapor-16-elite",
		date: "12/05/2026",
		author: "Admin",
	},
	{
		id: 5,
		title: "TOP 20 GIÀY ĐÁ BÓNG NỔI BẬT NHẤT NĂM 2025",
		excerpt:
			'Năm 2025 là một năm "đánh thẳng vào cảm xúc" của cộng đồng giày đá...',
		image: "https://cdn.hstatic.net/files/200000278317/article/top-20-giay-da-bong-noi-bat-nhat-2025-21_5ba47d5f94af49e3a05c14eb6ecbceb6_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/top-20-giay-da-bong-noi-bat-nhat-2025",
		date: "10/05/2026",
		author: "Admin",
	},
	{
		id: 6,
		title: "Nike Tiempo Maestro vs Ligera: Khác nhau ở điểm...",
		excerpt:
			"Nếu bạn đã thấy Nike giới thiệu Tiempo Maestro từ đầu tháng 12, cảm giác...",
		image: "https://cdn.hstatic.net/files/200000278317/article/nike-tiempo-maestro-vs-ligera-khac-nhau-o-dau-4_dbee38525aa34c0897a95f70049507ef_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/nike-tiempo-maestro-vs-ligera-khac-nhau-o-dau",
		date: "08/05/2026",
		author: "Shoe Expert",
	},
	{
		id: 7,
		title: 'Adidas F50 TUNiT x Messi 2026: remake 2006 "huyền...',
		excerpt:
			"Có những đôi giày chỉ cần nhìn một đường nét là nhớ ngay cả một...",
		image: "https://cdn.hstatic.net/files/200000278317/article/adidas-f50-tunit-x-messi-2026-remake-2006-huyen-thoai-tro-lai-1_5cabac3d2a3847d7a5e70d472d55ef1a_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/adidas-f50-tunit-x-messi-2026-remake-2006-huyen-thoai-tro-lai",
		date: "05/05/2026",
		author: "Admin",
	},
	{
		id: 8,
		title: 'PUMA FUTURE 9 "Cosmic Art": phối màu bùng nổ...',
		excerpt:
			'PUMA mở màn 2026 bằng một phiên bản FUTURE 9 nhìn là biết "dành cho...',
		image: "https://cdn.hstatic.net/files/200000278317/article/puma-future-9-cosmic-art-3_9ed8323dceab4ea0b8b37701002f8da5_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/puma-future-9-cosmic-art",
		date: "01/05/2026",
		author: "Admin",
	},
	{
		id: 9,
		title: 'PUMA Eclipse Pack 2026: giày đen chuẩn "stealth"',
		excerpt:
			"Có những phối màu càng đơn giản càng dễ bán, và giày đen là ví...",
		image: "https://cdn.hstatic.net/files/200000278317/article/puma-eclipse-pack-2026-4_b31b954cba16412b8d68d9e39ff5e183_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/puma-eclipse-pack-2026",
		date: "28/04/2026",
		author: "Admin",
	},
	{
		id: 10,
		title: 'REVIEW TIEMPO LIGERA PRO TF - GIÀY "TÂN CỔ ĐIỂN"',
		excerpt:
			"Nếu mình nói Tiempo Ligera Pro TF là một trong những đôi giày đáng tiền...",
		image: "https://cdn.hstatic.net/files/200000278317/article/review-tiempo-ligera-pro-tf-1_30ce962b0f66458dbb4dde07a5491f03_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/review-tiempo-ligera-pro-tf",
		date: "25/04/2026",
		author: "Shoe Expert",
	},
	{
		id: 11,
		title: 'Adidas Predator 26 "Unlocked" - phối đỏ/trắng tôn vinh di sản',
		excerpt:
			"Có những phối màu ra mắt đầu năm chỉ để đẹp cho có. Nhưng với...",
		image: "https://cdn.hstatic.net/files/200000278317/article/predator-26-unlocked-mo-man-2026-3_68f9d67db19f47edb3546f49c1779c5a_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/predator-26-unlocked-mo-man-2026",
		date: "20/04/2026",
		author: "Admin",
	},
	{
		id: 12,
		title: 'Mizuno "Unity Sky" Pack mở màn 2026: Alpha III & Morelia Neo IV',
		excerpt:
			"Bước sang năm mới, nhiều hãng chọn cách đập vào mắt bằng những phối màu...",
		image: "https://cdn.hstatic.net/files/200000278317/article/mizuno-unity-sky-pack-mo-man-2026-alpha-iii-va-morelia-neo-iv-1_c40c0b19f3a7456b8c4f59981cd6aadf_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/mizuno-unity-sky-pack-mo-man-2026-alpha-iii-va-morelia-neo-iv",
		date: "15/04/2026",
		author: "Admin",
	},
	{
		id: 13,
		title: "Nike Ra Mắt Mercurial Vapor 16 Vini Jr Signature 2026",
		excerpt:
			"Nike ra mắt phiên bản chữ ký thứ 2 của Vinícius Júnior trong năm 2026...",
		image: "https://cdn.hstatic.net/files/200000278317/article/nike-mercurial-vapor-16-vini-jr-signature-2026-3_75df2c68c5594dfc86db634e499fa3b7_large.jpg",
		link: "https://thanhhungfutsal.com/blogs/tin-tuc/nike-mercurial-vapor-16-vini-jr-signature-2026",
		date: "15/04/2026",
		author: "Admin",
	},
];

// Featured = first item; rest = grid
const [featured, ...rest] = MOCK_BLOGS;

const Blog = () => (
	<div className="bg-white font-sans min-h-screen">
		{/* ── Page header ── */}
		<div className="border-b border-gray-200 py-16 text-center">
			<p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-500 mb-4">
				ShoesStore
			</p>
			<h1 className="text-3xl md:text-5xl font-black text-black uppercase tracking-widest mb-4">
				Tin Tức & Xu Hướng
			</h1>
			<p className="text-gray-500 text-sm tracking-wide">
				Cập nhật thông tin mới nhất về thế giới Sneaker & Bóng Đá
			</p>
		</div>

		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
			{/* ── Featured post ── */}
			<a
				href={featured.link}
				target="_blank"
				rel="noopener noreferrer"
				className="group block mb-20">
				<div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
					<div className="w-full lg:w-3/5 overflow-hidden rounded-sm relative bg-gray-100">
						<img
							src={featured.image}
							alt={featured.title}
							className="w-full aspect-[16/9] object-cover transition-transform duration-700 group-hover:scale-105"
						/>
						<span className="absolute top-4 left-4 bg-black text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-sm">
							Nổi bật
						</span>
					</div>
					<div className="w-full lg:w-2/5 flex flex-col justify-center">
						<div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
							<span className="flex items-center gap-2">
								<Calendar size={14} />
								{featured.date}
							</span>
							<span className="flex items-center gap-2">
								<User size={14} />
								{featured.author}
							</span>
						</div>
						<h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-wide leading-tight mb-4 group-hover:text-gray-600 transition-colors">
							{featured.title}
						</h2>
						<p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
							{featured.excerpt}
						</p>
						<div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black border-b-2 border-black pb-1 w-fit group-hover:text-gray-600 group-hover:border-gray-600 transition-colors">
							Đọc tiếp <ArrowRight size={14} />
						</div>
					</div>
				</div>
			</a>

			{/* ── Grid ── */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
				{rest.map((blog) => (
					<a
						key={blog.id}
						href={blog.link}
						target="_blank"
						rel="noopener noreferrer"
						className="group flex flex-col">
						<div className="overflow-hidden relative bg-gray-100 mb-6 rounded-sm">
							<img
								src={blog.image}
								alt={blog.title}
								className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
							/>
							{blog.author === "Shoe Expert" && (
								<span className="absolute top-3 left-3 bg-white text-black text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-sm">
									Expert
								</span>
							)}
						</div>

						<div className="flex flex-col flex-1">
							<div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
								<span className="flex items-center gap-1.5">
									<Calendar size={12} />
									{blog.date}
								</span>
							</div>
							<h2 className="text-lg font-bold text-black uppercase tracking-wide leading-snug mb-3 line-clamp-2 group-hover:text-gray-600 transition-colors">
								{blog.title}
							</h2>
							<p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2 flex-1">
								{blog.excerpt}
							</p>
							<div className="flex items-center justify-between border-t border-gray-200 pt-4 mt-auto">
								<span className="text-xs font-bold uppercase tracking-widest text-black flex items-center gap-2">
									Chi tiết{" "}
									<ArrowRight
										size={14}
										className="transition-transform group-hover:translate-x-1"
									/>
								</span>
								<ArrowUpRight
									size={16}
									className="text-gray-400 group-hover:text-black transition-colors"
								/>
							</div>
						</div>
					</a>
				))}
			</div>
		</div>
	</div>
);

export default Blog;
