import { Link } from "react-router-dom";
import {
	Facebook,
	Instagram,
	Twitter,
	MapPin,
	Phone,
	Mail,
} from "lucide-react";

const Footer = () => {
	const year = new Date().getFullYear();
	return (
		<>
			<style>{`
        .ftr-link { 
          color: #6b7280; 
          font-size: 14px; 
          text-decoration: none; 
          transition: color 0.2s; 
        }
        .ftr-link:hover { color: #000; }
        .soc { 
          width: 36px; height: 36px; 
          border-radius: 50%; 
          display: flex; align-items: center; justify-content: center;
          background: transparent; border: 1px solid #e5e7eb; 
          color: #4b5563; transition: all 0.2s; 
        }
        .soc:hover { 
          background: #000; border-color: #000; color: #fff; 
        }
      `}</style>

			<footer className="bg-white font-sans border-t border-gray-200">
				{/* Newsletter Section */}
				<div className="border-b border-gray-100">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
						<div>
							<p className="text-[10px] font-bold tracking-[.2em] uppercase text-gray-500 mb-2">
								Đăng ký nhận bản tin
							</p>
							<h3 className="text-2xl font-bold text-black uppercase tracking-wide">
								Nhận ngay ưu đãi 10%
							</h3>
						</div>
						<div className="flex gap-4 w-full md:w-auto items-end">
							<input
								type="email"
								placeholder="Nhập email của bạn..."
								className="flex-1 md:w-72 bg-transparent border-b border-gray-300 pb-2 text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors rounded-none"
							/>
							<button className="px-6 py-2 bg-black hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-widest transition-colors rounded-sm h-fit">
								Đăng ký
							</button>
						</div>
					</div>
				</div>

				{/* Main Grid */}
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
						{/* Brand */}
						<div>
							<div className="flex items-center gap-3 mb-6">
								<div className="w-8 h-8 bg-black flex items-center justify-center rounded-sm">
									<svg
										width="16"
										height="16"
										viewBox="0 0 24 24"
										fill="none"
										stroke="white"
										strokeWidth="1.5"
										strokeLinecap="round">
										<path d="M3 14c0 2 1 3 3 3h12c1.5 0 3-1 3-3v-1H3v1z" />
										<path d="M3 13L6 7l3 2 3-3 3 3 3-2 1 4.5" />
									</svg>
								</div>
								<span className="text-lg font-black text-black tracking-widest uppercase">
									Shoes
									<span className="font-light">Store</span>
								</span>
							</div>
							<p className="text-gray-500 text-sm leading-relaxed mb-8">
								Cung cấp các mẫu giày chính hãng, phong cách tối
								giản và chất lượng vượt thời gian. Định hình
								phong cách của riêng bạn.
							</p>
							<div className="flex gap-3">
								{[
									<Facebook
										size={16}
										strokeWidth={1.5}
									/>,
									<Instagram
										size={16}
										strokeWidth={1.5}
									/>,
									<Twitter
										size={16}
										strokeWidth={1.5}
									/>,
								].map((ic, i) => (
									<a
										key={i}
										href="#"
										className="soc">
										{ic}
									</a>
								))}
							</div>
						</div>

						{/* Menu Khám phá */}
						<div>
							<h4 className="text-xs font-bold tracking-[.15em] uppercase text-black mb-6">
								Khám Phá
							</h4>
							<ul className="space-y-4">
								{[
									{ l: "Trang chủ", p: "/" },
									{ l: "Về chúng tôi", p: "/about" },
									{ l: "Sản phẩm mới", p: "/shop" },
									{ l: "Tin tức", p: "/blog" },
								].map((x) => (
									<li key={x.p}>
										<Link
											to={x.p}
											className="ftr-link">
											{x.l}
										</Link>
									</li>
								))}
							</ul>
						</div>

						{/* Hỗ trợ khách hàng */}
						<div>
							<h4 className="text-xs font-bold tracking-[.15em] uppercase text-black mb-6">
								Khách hàng
							</h4>
							<ul className="space-y-4">
								{[
									"Chính sách đổi trả",
									"Chính sách bảo mật",
									"Điều khoản dịch vụ",
									"Hướng dẫn chọn size",
								].map((l) => (
									<li key={l}>
										<Link
											to="/policy"
											className="ftr-link">
											{l}
										</Link>
									</li>
								))}
							</ul>
						</div>

						{/* Liên hệ */}
						<div>
							<h4 className="text-xs font-bold tracking-[.15em] uppercase text-black mb-6">
								Liên Hệ
							</h4>
							<ul className="space-y-4">
								{[
									{
										ic: <MapPin size={16} />,
										t: "123 Đường Nguyễn Văn Linh, Q. Ninh Kiều, TP. Cần Thơ",
									},
									{
										ic: <Phone size={16} />,
										t: "1900 123 456",
									},
									{
										ic: <Mail size={16} />,
										t: "support@ShoesStore.vn",
									},
								].map((x, i) => (
									<li
										key={i}
										className="flex items-start gap-3">
										<div className="text-gray-400 mt-0.5">
											{x.ic}
										</div>
										<span className="text-gray-500 text-sm leading-relaxed">
											{x.t}
										</span>
									</li>
								))}
							</ul>
						</div>
					</div>

					{/* Bottom Footer */}
					<div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
						<p className="text-gray-400 text-xs">
							&copy; {year} ShoesStore. All rights reserved.
						</p>
						<div className="flex items-center gap-3">
							{["VISA", "MASTERCARD", "MOMO", "ZALOPAY"].map(
								(p) => (
									<span
										key={p}
										className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
										{p}
									</span>
								),
							)}
						</div>
					</div>
				</div>
			</footer>
		</>
	);
};

export default Footer;
