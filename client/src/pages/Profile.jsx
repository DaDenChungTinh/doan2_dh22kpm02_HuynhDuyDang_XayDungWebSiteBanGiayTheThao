import {
	Camera,
	Lock,
	LogOut,
	Mail,
	MapPin,
	Package,
	Phone,
	User,
	ArrowRight,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { apiUploadImage } from "../api/admin";
import Swal from "sweetalert2";
import { apiCancelMyOrder, apiGetMyOrders } from "../api/order";
import { apiGetUserProfile, apiUpdateUserProfile } from "../api/user";
import { loginSuccess, logout } from "../redux/authSlice";

/* ─── Helpers ─── */
const Spinner = ({ size = 16, color = "black" }) => (
	<svg
		className="animate-spin"
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		stroke={color}
		strokeWidth="2">
		<circle
			cx="12"
			cy="12"
			r="10"
			strokeOpacity=".2"
		/>
		<path d="M12 2a10 10 0 0 1 10 10" />
	</svg>
);

const fmt = (n) =>
	new Intl.NumberFormat("vi-VN", {
		style: "currency",
		currency: "VND",
	}).format(n);

const INPUT =
	"w-full pl-11 pr-4 py-3 bg-transparent border border-gray-300 rounded-sm text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors";
const INPUT_RO =
	"w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-sm text-sm text-gray-500 outline-none cursor-not-allowed";

const STATUS_CFG = {
	Delivered: {
		label: "ĐÃ GIAO",
		cls: "bg-gray-100 text-black",
		dot: "bg-green-500",
	},
	Cancelled: {
		label: "ĐÃ HỦY",
		cls: "bg-gray-100 text-black",
		dot: "bg-red-500",
	},
	Shipping: {
		label: "ĐANG GIAO",
		cls: "bg-black text-white",
		dot: "bg-white",
	},
	Pending: {
		label: "CHỜ XỬ LÝ",
		cls: "bg-gray-100 text-gray-600",
		dot: "bg-gray-400",
	},
};

const Badge = ({ status }) => {
	const s = STATUS_CFG[status] || STATUS_CFG.Pending;
	return (
		<span
			className={`inline-flex items-center gap-2 px-3 py-1 rounded-sm text-[10px] font-bold tracking-widest uppercase ${s.cls}`}>
			<span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} /> {s.label}
		</span>
	);
};

/* ─── Profile Component ─── */
const Profile = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const [activeTab, setActiveTab] = useState("info");
	const [loading, setLoading] = useState(true);
	const [userData, setUserData] = useState(null);
	const [uploading, setUploading] = useState(false);

	useEffect(() => {
		fetchProfile();
	}, []); // eslint-disable-line

	const fetchProfile = async () => {
		try {
			const res = await apiGetUserProfile();
			if (res.success) setUserData(res.result);
		} catch (error) {
			toast.error("Phiên đăng nhập hết hạn");
			dispatch(logout());
			navigate("/login");
		} finally {
			setLoading(false);
		}
	};

	const handleLogout = () => {
		dispatch(logout());
		localStorage.removeItem("token");
		localStorage.removeItem("userInfo");
		navigate("/login");
		toast.success("Đã đăng xuất");
	};

	const handleAvatarUpload = async (e) => {
		const file = e.target.files[0];
		if (!file) return;
		if (!file.type.startsWith("image/"))
			return toast.error("Vui lòng chọn file hình ảnh!");
		setUploading(true);
		const tid = toast.loading("Đang tải ảnh lên...");
		try {
			const fd = new FormData();
			fd.append("image", file);
			const up = await apiUploadImage(fd);
			if (up.success) {
				const upd = await apiUpdateUserProfile({ avatar: up.url });
				if (upd.success) {
					toast.success("Cập nhật Avatar thành công!", { id: tid });
					setUserData(upd.result);
					localStorage.setItem("token", upd.token);
					localStorage.setItem(
						"userInfo",
						JSON.stringify(upd.result),
					);
					dispatch(
						loginSuccess({ user: upd.result, token: upd.token }),
					);
				}
			}
		} catch (error) {
			toast.error("Lỗi khi tải ảnh lên!", { id: tid });
		} finally {
			setUploading(false);
		}
	};

	const TABS = [
		{ id: "info", Icon: User, label: "Tài khoản" },
		{ id: "orders", Icon: Package, label: "Đơn hàng" },
		{ id: "password", Icon: Lock, label: "Mật khẩu" },
	];

	if (loading)
		return (
			<div className="min-h-screen flex flex-col items-center justify-center bg-white font-sans gap-4">
				<Spinner size={24} />{" "}
				<p className="text-xs font-bold text-gray-400 tracking-[0.2em] uppercase">
					Đang tải...
				</p>
			</div>
		);

	return (
		<div className="bg-white min-h-screen py-12 font-sans border-t border-gray-100">
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* ── Hero card ── */}
				<div className="border border-gray-200 p-8 mb-10 flex flex-col sm:flex-row items-center sm:items-start gap-8 rounded-sm bg-gray-50">
					<div className="relative shrink-0">
						<div className="w-24 h-24 bg-white border border-gray-200 flex items-center justify-center text-black font-black text-3xl rounded-sm overflow-hidden">
							{userData?.avatar ? (
								<img
									src={userData.avatar}
									alt="avatar"
									className="w-full h-full object-cover"
								/>
							) : (
								userData?.name?.charAt(0).toUpperCase()
							)}
						</div>
						<input
							type="file"
							id="avatar-upload"
							accept="image/*"
							className="hidden"
							onChange={handleAvatarUpload}
							disabled={uploading}
						/>
						<label
							htmlFor="avatar-upload"
							className="absolute -bottom-3 -right-3 w-8 h-8 bg-black hover:bg-gray-800 text-white flex items-center justify-center cursor-pointer transition-colors rounded-sm border border-white">
							{uploading ? (
								<Spinner
									size={12}
									color="white"
								/>
							) : (
								<Camera size={14} />
							)}
						</label>
					</div>

					<div className="flex-1 text-center sm:text-left">
						<h1 className="text-2xl font-black text-black uppercase tracking-widest mb-1">
							{userData?.name}
						</h1>
						<p className="text-sm text-gray-500 mb-3">
							{userData?.email}
						</p>
						<span className="inline-block px-3 py-1 bg-black text-white text-[10px] font-bold tracking-widest uppercase rounded-sm">
							{userData?.role}
						</span>
					</div>

					<button
						onClick={handleLogout}
						className="hidden sm:flex items-center gap-2 px-6 py-3 border border-gray-300 text-xs font-bold uppercase tracking-widest text-black hover:border-black transition-all rounded-sm">
						<LogOut size={14} /> Đăng xuất
					</button>
				</div>

				{/* ── Content layout ── */}
				<div className="flex flex-col md:flex-row gap-10">
					{/* Sidebar */}
					<aside className="w-full md:w-56 shrink-0">
						<nav className="flex flex-col gap-2">
							{TABS.map(({ id, Icon, label }) => (
								<button
									key={id}
									onClick={() => setActiveTab(id)}
									className={`flex items-center gap-3 px-5 py-4 text-xs font-bold uppercase tracking-widest transition-all rounded-sm border
                  ${activeTab === id ? "border-black bg-black text-white" : "border-transparent text-gray-500 hover:border-gray-300 hover:text-black"}`}>
									<Icon
										size={16}
										strokeWidth={1.5}
									/>{" "}
									{label}
								</button>
							))}
							<div className="h-px bg-gray-200 my-2" />
							<button
								onClick={handleLogout}
								className="flex items-center gap-3 px-5 py-4 text-xs font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 transition-colors rounded-sm">
								<LogOut
									size={16}
									strokeWidth={1.5}
								/>{" "}
								Đăng xuất
							</button>
						</nav>
					</aside>

					{/* Main */}
					<main className="flex-1 border border-gray-200 p-6 md:p-10 rounded-sm">
						{activeTab === "info" && (
							<ProfileInfo
								user={userData}
								dispatch={dispatch}
							/>
						)}
						{activeTab === "orders" && <MyOrders />}
						{activeTab === "password" && <ChangePassword />}
					</main>
				</div>
			</div>
		</div>
	);
};

/* ─── Profile Info ─── */
const ProfileInfo = ({ user, dispatch }) => {
	const [form, setForm] = useState({
		name: user?.name || "",
		email: user?.email || "",
		phone: user?.phone || "",
		address: user?.address || "",
	});
	const [loading, setLoading] = useState(false);

	const onChange = (e) =>
		setForm({ ...form, [e.target.name]: e.target.value });

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			const res = await apiUpdateUserProfile(form);
			if (res.success) {
				toast.success("Cập nhật thành công!");
				localStorage.setItem("token", res.token);
				localStorage.setItem("userInfo", JSON.stringify(res.result));
				dispatch(loginSuccess({ user: res.result, token: res.token }));
			}
		} catch (error) {
			toast.error(error.response?.data?.message || "Lỗi cập nhật");
		} finally {
			setLoading(false);
		}
	};

	const FIELDS = [
		{
			name: "name",
			label: "Họ và tên",
			Icon: User,
			type: "text",
			ro: false,
		},
		{ name: "email", label: "Email", Icon: Mail, type: "email", ro: true },
		{
			name: "phone",
			label: "Số điện thoại",
			Icon: Phone,
			type: "text",
			ro: false,
		},
		{
			name: "address",
			label: "Địa chỉ",
			Icon: MapPin,
			type: "text",
			ro: false,
		},
	];

	return (
		<form onSubmit={handleSubmit}>
			<h2 className="text-xl font-black uppercase tracking-widest text-black mb-8 border-b border-gray-200 pb-4">
				Thông tin cá nhân
			</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
				{FIELDS.map(({ name, label, Icon, type, ro }) => (
					<div key={name}>
						<label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-2">
							{label}
						</label>
						<div className="relative">
							<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
								<Icon
									size={16}
									className="text-gray-400"
								/>
							</div>
							<input
								name={name}
								type={type}
								value={form[name]}
								onChange={onChange}
								readOnly={ro}
								className={ro ? INPUT_RO : INPUT}
							/>
						</div>
					</div>
				))}
			</div>
			<button
				type="submit"
				disabled={loading}
				className="px-8 py-4 bg-black hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-widest transition-colors disabled:opacity-50 rounded-sm">
				{loading ? "ĐANG LƯU..." : "LƯU THAY ĐỔI"}
			</button>
		</form>
	);
};

/* ─── Change Password ─── */
const ChangePassword = () => {
	const [pw, setPw] = useState({ password: "", confirmPassword: "" });
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (pw.password !== pw.confirmPassword)
			return toast.error("Mật khẩu xác nhận không khớp");
		if (pw.password.length < 6)
			return toast.error("Mật khẩu phải từ 6 ký tự trở lên");
		setLoading(true);
		try {
			const res = await apiUpdateUserProfile({ password: pw.password });
			if (res.success) {
				toast.success("Đổi mật khẩu thành công");
				setPw({ password: "", confirmPassword: "" });
			}
		} catch (error) {
			toast.error("Lỗi đổi mật khẩu");
		} finally {
			setLoading(false);
		}
	};

	return (
		<form onSubmit={handleSubmit}>
			<h2 className="text-xl font-black uppercase tracking-widest text-black mb-8 border-b border-gray-200 pb-4">
				Đổi mật khẩu
			</h2>
			<div className="max-w-md space-y-6 mb-8">
				{[
					{
						k: "password",
						lbl: "Mật khẩu mới",
						ph: "Tối thiểu 6 ký tự",
					},
					{
						k: "confirmPassword",
						lbl: "Xác nhận mật khẩu",
						ph: "Nhập lại mật khẩu mới",
					},
				].map(({ k, lbl, ph }) => (
					<div key={k}>
						<label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-2">
							{lbl}
						</label>
						<div className="relative">
							<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
								<Lock
									size={16}
									className="text-gray-400"
								/>
							</div>
							<input
								type="password"
								value={pw[k]}
								placeholder={ph}
								onChange={(e) =>
									setPw({ ...pw, [k]: e.target.value })
								}
								className={INPUT}
							/>
						</div>
					</div>
				))}
			</div>
			<button
				type="submit"
				disabled={loading}
				className="px-8 py-4 bg-black hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-widest transition-colors disabled:opacity-50 rounded-sm">
				{loading ? "ĐANG XỬ LÝ..." : "CẬP NHẬT MẬT KHẨU"}
			</button>
		</form>
	);
};

/* ─── My Orders ─── */
const MyOrders = () => {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		(async () => {
			try {
				const r = await apiGetMyOrders();
				if (r.success) setOrders(r.result);
			} catch (e) {
				console.error(e);
			} finally {
				setLoading(false);
			}
		})();
	}, []);

	const handleCancelOrder = async (orderId) => {
		const r = await Swal.fire({
			title: "Hủy đơn hàng?",
			text: "Bạn chắc chắn muốn hủy đơn hàng này?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonColor: "#000",
			cancelButtonColor: "#9ca3af",
			confirmButtonText: "ĐỒNG Ý",
			cancelButtonText: "ĐÓNG",
		});
		if (r.isConfirmed) {
			try {
				const res = await apiCancelMyOrder(orderId);
				if (res.success) {
					toast.success("Hủy đơn hàng thành công!");
					setOrders(
						orders.map((o) =>
							o._id === orderId
								? { ...o, status: "Cancelled" }
								: o,
						),
					);
				}
			} catch (error) {
				toast.error("Lỗi khi hủy đơn hàng");
			}
		}
	};

	if (loading)
		return (
			<div className="py-10 flex items-center justify-center gap-3">
				<Spinner />{" "}
				<span className="text-xs font-bold text-gray-400 uppercase">
					Đang tải...
				</span>
			</div>
		);

	return (
		<div>
			<h2 className="text-xl font-black uppercase tracking-widest text-black mb-8 border-b border-gray-200 pb-4">
				Lịch sử đơn hàng
			</h2>
			{orders.length === 0 ? (
				<div className="text-center py-10">
					<Package
						size={40}
						className="text-gray-300 mx-auto mb-4"
						strokeWidth={1}
					/>
					<p className="text-gray-500 text-sm mb-6">
						Bạn chưa có đơn hàng nào.
					</p>
					<Link
						to="/shop"
						className="border border-black px-6 py-3 text-xs font-bold uppercase tracking-widest text-black hover:bg-black hover:text-white transition-colors rounded-sm">
						Bắt đầu mua sắm
					</Link>
				</div>
			) : (
				<div className="space-y-4">
					{orders.map((order) => (
						<div
							key={order._id}
							className="flex flex-col lg:flex-row lg:items-center justify-between p-6 border border-gray-200 rounded-sm hover:border-black transition-colors gap-4 bg-gray-50">
							<div className="flex gap-4 items-center">
								<div className="w-12 h-12 bg-white border border-gray-200 flex items-center justify-center rounded-sm shrink-0">
									<Package
										size={20}
										className="text-black"
										strokeWidth={1.5}
									/>
								</div>
								<div>
									<p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
										#{order._id.slice(-8).toUpperCase()}
									</p>
									<p className="text-base font-black text-black">
										{fmt(order.totalPrice)}
									</p>
									<p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">
										{new Date(
											order.createdAt,
										).toLocaleDateString("vi-VN")}
									</p>
								</div>
							</div>
							<div className="flex items-center gap-4 lg:justify-end border-t lg:border-t-0 border-gray-200 pt-4 lg:pt-0">
								<Badge status={order.status} />
								<Link
									to={`/order/${order._id}`}
									className="text-xs font-bold uppercase tracking-widest text-black hover:text-gray-500 transition-colors border-l border-gray-300 pl-4">
									Chi tiết{" "}
									<ArrowRight
										size={12}
										className="inline ml-1"
									/>
								</Link>
								{order.status === "Pending" && (
									<button
										onClick={() =>
											handleCancelOrder(order._id)
										}
										className="text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors border-l border-gray-300 pl-4">
										Hủy đơn
									</button>
								)}
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default Profile;
