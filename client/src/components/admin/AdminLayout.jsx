import React, { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
	LayoutDashboard,
	ShoppingBag,
	Package,
	Users,
	LogOut,
	Menu,
	ListTree,
	Tag,
	ChevronRight,
	Store,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/authSlice";

const MENU = [
	{ title: "Tổng quan", path: "/admin/dashboard", icon: LayoutDashboard },
	{ title: "Đơn hàng", path: "/admin/orders", icon: ShoppingBag },
	{ title: "Sản phẩm", path: "/admin/products", icon: Package },
	{ title: "Danh mục", path: "/admin/categories", icon: ListTree },
	{ title: "Thương hiệu", path: "/admin/brands", icon: Tag },
	{ title: "Khách hàng", path: "/admin/users", icon: Users },
];

const AdminLayout = () => {
	const [open, setOpen] = useState(true);
	const location = useLocation();
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const activeItem = MENU.find((m) => location.pathname.includes(m.path));

	const handleLogout = () => {
		dispatch(logout());
		localStorage.removeItem("token");
		localStorage.removeItem("userInfo");
		navigate("/login");
	};

	return (
		<div className="min-h-screen flex font-sans bg-gray-50">
			{/* ── SIDEBAR ── */}
			<aside
				className={`shrink-0 h-screen sticky top-0 flex flex-col bg-white border-r border-gray-200 transition-all duration-300 z-50 ${open ? "w-64" : "w-0 md:w-20"} overflow-hidden`}>
				{/* Logo */}
				<div className="h-20 flex items-center justify-center border-b border-gray-200 shrink-0 px-4">
					<Link
						to="/admin/dashboard"
						className="flex items-center gap-3">
						<div className="w-10 h-10 bg-black flex items-center justify-center rounded-sm shrink-0">
							<Store
								size={18}
								className="text-white"
								strokeWidth={1.5}
							/>
						</div>
						{open && (
							<div className="overflow-hidden">
								<p className="text-lg font-black text-black uppercase tracking-widest leading-none">
									ShoesStore
								</p>
								<p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase mt-1">
									Admin Panel
								</p>
							</div>
						)}
					</Link>
				</div>

				{/* Nav */}
				<nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
					{MENU.map(({ title, path, icon: Icon }) => {
						const isActive = location.pathname.includes(path);
						return (
							<Link
								key={path}
								to={path}
								className={`flex items-center gap-4 px-4 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all
                ${isActive ? "bg-black text-white" : "text-gray-500 hover:bg-gray-100 hover:text-black"}`}>
								<Icon
									size={18}
									className="shrink-0"
									strokeWidth={1.5}
								/>
								{open && (
									<span className="truncate">{title}</span>
								)}
								{open && isActive && (
									<ChevronRight
										size={14}
										className="ml-auto opacity-50"
									/>
								)}
							</Link>
						);
					})}
				</nav>

				{/* Footer */}
				<div className="p-4 border-t border-gray-200 shrink-0 space-y-2 bg-gray-50">
					<Link
						to="/"
						className="flex items-center gap-4 px-4 py-3 rounded-sm text-xs font-bold uppercase tracking-widest text-gray-500 hover:bg-gray-200 hover:text-black transition-colors">
						<Store
							size={18}
							className="shrink-0"
							strokeWidth={1.5}
						/>
						{open && "Xem cửa hàng"}
					</Link>
					<button
						onClick={handleLogout}
						className="w-full flex items-center gap-4 px-4 py-3 rounded-sm text-xs font-bold uppercase tracking-widest text-red-500 hover:bg-red-100 transition-colors">
						<LogOut
							size={18}
							className="shrink-0"
							strokeWidth={1.5}
						/>
						{open && "Đăng xuất"}
					</button>
				</div>
			</aside>

			{/* ── MAIN ── */}
			<main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
				{/* Top bar */}
				<header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 md:px-10 shrink-0">
					<div className="flex items-center gap-4">
						<button
							onClick={() => setOpen(!open)}
							className="w-10 h-10 border border-gray-200 flex items-center justify-center text-black hover:bg-gray-100 transition-colors rounded-sm">
							<Menu
								size={20}
								strokeWidth={1.5}
							/>
						</button>
						<div>
							<h2 className="text-xl font-black text-black uppercase tracking-widest leading-none">
								{activeItem?.title || "Quản trị"}
							</h2>
						</div>
					</div>

					<div className="flex items-center gap-4">
						<div className="w-10 h-10 border border-gray-200 flex items-center justify-center text-black font-black text-lg rounded-sm bg-gray-50">
							A
						</div>
					</div>
				</header>

				{/* Page content */}
				<div className="flex-1 overflow-auto p-6 md:p-10">
					<Outlet />
				</div>
			</main>
		</div>
	);
};

export default AdminLayout;
