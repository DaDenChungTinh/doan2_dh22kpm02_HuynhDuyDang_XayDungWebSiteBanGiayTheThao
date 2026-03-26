import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
	ShoppingBag,
	LogOut,
	Menu,
	X,
	ShieldCheck,
	ChevronDown,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

const navLinks = [
	{ title: "Trang chủ", path: "/" },
	{ title: "Sản phẩm", path: "/shop" },
	{ title: "Về chúng tôi", path: "/about" },
	{ title: "Tin tức", path: "/blog" },
	{ title: "Liên hệ", path: "/contact" },
];

const Header = () => {
	const { user } = useSelector((s) => s.auth);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocation();
	const [mobileOpen, setMobileOpen] = useState(false);

	const handleLogout = () => {
		dispatch(logout());
		localStorage.removeItem("token");
		localStorage.removeItem("userInfo");
		navigate("/login");
	};

	const isActive = (path) => {
		if (path === "/" && location.pathname !== "/") return false;
		return location.pathname.startsWith(path);
	};

	return (
		<>
			<style>{`
        .nav-link {
          position: relative;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #6b7280; /* text-gray-500 */
          transition: color 0.2s;
          text-decoration: none;
          padding-bottom: 4px;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 1.5px;
          background: #000;
          transition: width 0.3s ease;
        }
        .nav-link:hover,
        .nav-link.active { color: #000; }
        .nav-link:hover::after,
        .nav-link.active::after { width: 100%; }

        .user-dropdown {
          opacity: 0; visibility: hidden;
          transform: translateY(8px);
          transition: all 0.2s ease;
        }
        .user-trigger:hover .user-dropdown,
        .user-trigger:focus-within .user-dropdown {
          opacity: 1; visibility: visible;
          transform: translateY(0);
        }

        .mobile-menu {
          animation: slideDown 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

			<header className="bg-white border-b border-gray-200 sticky top-0 z-50 font-sans">
				<nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
					{/* ── Logo ───────────────────────────────────────────── */}
					<Link
						to="/"
						className="flex items-center gap-3 shrink-0 group">
						<div className="w-10 h-10 bg-black flex items-center justify-center transition-transform group-hover:scale-105 rounded-sm">
							<svg
								width="22"
								height="22"
								viewBox="0 0 24 24"
								fill="none"
								stroke="white"
								strokeWidth="1.5"
								strokeLinecap="round">
								<path d="M3 14c0 2 1 3 3 3h12c1.5 0 3-1 3-3v-1H3v1z" />
								<path d="M3 13L6 7l3 2 3-3 3 3 3-2 1 4.5" />
							</svg>
						</div>
						<span className="text-xl font-black text-black tracking-widest uppercase">
							Shoes
							<span className="text-gray-400 font-light">
								Store
							</span>
						</span>
					</Link>

					{/* ── Desktop Nav ─────────────────────────────────────── */}
					<div className="hidden lg:flex items-center gap-8 mt-1">
						{navLinks.map((link) => (
							<Link
								key={link.path}
								to={link.path}
								className={`nav-link ${isActive(link.path) ? "active" : ""}`}>
								{link.title}
							</Link>
						))}
					</div>

					{/* ── Actions ─────────────────────────────────────────── */}
					<div className="flex items-center gap-5">
						{/* Cart */}
						<Link
							to="/cart"
							className="relative text-black hover:text-gray-500 transition-colors">
							<ShoppingBag
								size={22}
								strokeWidth={1.5}
							/>
						</Link>

						{/* User */}
						{user ? (
							<div className="user-trigger relative hidden sm:block">
								<button className="flex items-center gap-2 py-2 text-black hover:text-gray-500 transition-colors">
									<span className="text-sm font-bold uppercase tracking-wider hidden md:block">
										{user.name}
									</span>
									<ChevronDown size={14} />
								</button>

								{/* Dropdown */}
								<div className="user-dropdown absolute right-0 top-full w-56 bg-white border border-gray-200 shadow-lg py-2 z-50 rounded-sm">
									<div className="px-5 py-3 border-b border-gray-100 mb-2">
										<p className="text-[10px] tracking-widest uppercase text-gray-400 mb-1">
											Tài khoản
										</p>
										<p className="text-sm font-bold text-black truncate">
											{user.email}
										</p>
									</div>

									{user.role === "admin" && (
										<Link
											to="/admin/dashboard"
											className="block px-5 py-2.5 text-sm font-semibold text-black hover:bg-gray-50 transition-colors">
											Quản trị Admin
										</Link>
									)}
									<Link
										to="/profile"
										className="block px-5 py-2.5 text-sm text-gray-600 hover:text-black hover:bg-gray-50 transition-colors">
										Tài khoản của tôi
									</Link>
									<Link
										to="/my-orders"
										className="block px-5 py-2.5 text-sm text-gray-600 hover:text-black hover:bg-gray-50 transition-colors">
										Lịch sử đơn hàng
									</Link>

									<div className="border-t border-gray-100 mt-2 pt-2">
										<button
											onClick={handleLogout}
											className="w-full text-left px-5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
											Đăng xuất
										</button>
									</div>
								</div>
							</div>
						) : (
							<Link
								to="/login"
								className="hidden sm:flex items-center text-xs font-bold uppercase tracking-widest text-white bg-black px-6 py-2.5 hover:bg-gray-800 transition-colors rounded-sm">
								Đăng nhập
							</Link>
						)}

						{/* Hamburger */}
						<button
							className="lg:hidden text-black hover:text-gray-500 transition-colors"
							onClick={() => setMobileOpen(!mobileOpen)}>
							{mobileOpen ? (
								<X
									size={24}
									strokeWidth={1.5}
								/>
							) : (
								<Menu
									size={24}
									strokeWidth={1.5}
								/>
							)}
						</button>
					</div>
				</nav>

				{/* ── Mobile Menu ─────────────────────────────────────────── */}
				{mobileOpen && (
					<div className="mobile-menu lg:hidden bg-white border-t border-gray-200 px-4 pb-6 pt-4">
						<div className="space-y-1 mb-6">
							{navLinks.map((link) => (
								<Link
									key={link.path}
									to={link.path}
									onClick={() => setMobileOpen(false)}
									className={`block px-4 py-3 text-sm font-bold uppercase tracking-wider transition-colors
                    ${isActive(link.path) ? "bg-gray-100 text-black" : "text-gray-500 hover:bg-gray-50 hover:text-black"}`}>
									{link.title}
								</Link>
							))}
						</div>

						<div className="border-t border-gray-100 pt-6">
							{user ? (
								<>
									<div className="px-4 mb-4">
										<p className="text-sm font-bold text-black uppercase tracking-wider">
											{user.name}
										</p>
										<p className="text-xs text-gray-500">
											{user.email}
										</p>
									</div>
									{user.role === "admin" && (
										<Link
											to="/admin/dashboard"
											onClick={() => setMobileOpen(false)}
											className="block px-4 py-3 text-sm font-semibold text-black hover:bg-gray-50">
											Quản trị Admin
										</Link>
									)}
									<Link
										to="/profile"
										onClick={() => setMobileOpen(false)}
										className="block px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-black">
										Tài khoản của tôi
									</Link>
									<Link
										to="/my-orders"
										onClick={() => setMobileOpen(false)}
										className="block px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-black">
										Lịch sử đơn hàng
									</Link>
									<button
										onClick={() => {
											handleLogout();
											setMobileOpen(false);
										}}
										className="w-full text-left mt-2 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50">
										Đăng xuất
									</button>
								</>
							) : (
								<Link
									to="/login"
									onClick={() => setMobileOpen(false)}
									className="block w-full text-center bg-black text-white text-sm font-bold uppercase tracking-widest py-3 hover:bg-gray-800 transition-colors rounded-sm">
									Đăng nhập / Đăng ký
								</Link>
							)}
						</div>
					</div>
				)}
			</header>
		</>
	);
};

export default Header;
