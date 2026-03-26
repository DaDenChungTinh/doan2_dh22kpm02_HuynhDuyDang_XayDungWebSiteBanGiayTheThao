import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiCreateOrder } from "../api/order";
import { apiGetUserProfile } from "../api/user";
import { CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

// ── Helpers ──
const fmt = (n) =>
	new Intl.NumberFormat("vi-VN", {
		style: "currency",
		currency: "VND",
	}).format(n);
const fmtN = (n) => new Intl.NumberFormat("vi-VN").format(n);

const Spinner = () => (
	<svg
		className="animate-spin"
		width="18"
		height="18"
		viewBox="0 0 24 24"
		fill="none"
		stroke="white"
		strokeWidth="2.5">
		<circle
			cx="12"
			cy="12"
			r="10"
			strokeOpacity="0.3"
		/>
		<path d="M12 2a10 10 0 0 1 10 10" />
	</svg>
);

// ── Field ──
const Field = ({ label, children }) => (
	<div className="mb-5">
		<label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-2">
			{label}
		</label>
		{children}
	</div>
);
const inputCls =
	"w-full px-4 py-3 bg-transparent border border-gray-300 rounded-sm text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors";

// ── Payment Option ──
const PayOption = ({ value, title, desc, checked, onChange }) => (
	<label
		className={`flex items-start gap-4 p-5 rounded-sm border cursor-pointer transition-colors ${checked ? "border-black bg-gray-50" : "border-gray-200 bg-white hover:border-gray-400"}`}>
		<input
			type="radio"
			name="paymentMethod"
			value={value}
			checked={checked}
			onChange={onChange}
			className="hidden"
		/>
		<div
			className={`w-4 h-4 mt-0.5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${checked ? "border-black" : "border-gray-300"}`}>
			{checked && <div className="w-2 h-2 bg-black rounded-full" />}
		</div>
		<div>
			<p className="text-sm font-bold uppercase tracking-wide text-black mb-1">
				{title}
			</p>
			<p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
		</div>
	</label>
);

const Checkout = () => {
	const location = useLocation();
	const navigate = useNavigate();
	const cartData = location.state?.cartData;

	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState(false);
	const [form, setForm] = useState({
		fullName: "",
		phone: "",
		address: "",
		paymentMethod: "COD",
	});

	useEffect(() => {
		if (!cartData) return navigate("/cart");
		const fetchUser = async () => {
			try {
				const res = await apiGetUserProfile();
				if (res.success)
					setForm((p) => ({
						...p,
						fullName: res.result.name || "",
						phone: res.result.phone || "",
						address: res.result.address || "",
					}));
			} catch (e) {
				console.error("Lỗi lấy thông tin user", e);
			}
		};
		fetchUser();
	}, [cartData, navigate]);

	const handleChange = (e) =>
		setForm({ ...form, [e.target.name]: e.target.value });

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		const orderPayload = {
			orderItems: cartData.cartItems.map((i) => ({
				product: i.product,
				name: i.name,
				qty: i.quantity,
				image: i.image,
				price: i.price,
				selectedColor: i.color,
				selectedSize: i.size,
			})),
			shippingAddress: {
				fullName: form.fullName,
				phone: form.phone,
				address: form.address,
			},
			paymentMethod: form.paymentMethod,
			itemsPrice: cartData.totalPrice,
			shippingPrice: 0,
			totalPrice: cartData.totalPrice,
		};
		try {
			const res = await apiCreateOrder(orderPayload);
			if (res.success) {
				setSuccess(true);
				setTimeout(() => navigate("/my-orders"), 2500);
			}
		} catch (e) {
			toast.error(e.response?.data?.message || "Lỗi đặt hàng");
		} finally {
			setLoading(false);
		}
	};

	if (!cartData) return null;

	// ── Success screen ──
	if (success)
		return (
			<div className="min-h-screen flex flex-col items-center justify-center bg-white font-sans px-4 text-center">
				<div className="max-w-md w-full py-16">
					<CheckCircle
						size={64}
						className="text-black mx-auto mb-8"
						strokeWidth={1}
					/>
					<h1 className="text-3xl font-black text-black uppercase tracking-widest mb-4">
						ĐẶT HÀNG THÀNH CÔNG
					</h1>
					<p className="text-gray-500 text-sm mb-10 leading-relaxed">
						Cảm ơn bạn đã mua sắm tại ShoesStore. Đơn hàng đang được
						xử lý và sẽ sớm giao đến tay bạn.
					</p>
					<div className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-widest text-black">
						<Spinner /> <span>Chuyển hướng...</span>
					</div>
				</div>
			</div>
		);

	return (
		<div className="bg-white min-h-screen py-12 lg:py-20 font-sans border-t border-gray-100">
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div className="mb-12 border-b border-black pb-4">
					<h1 className="text-3xl md:text-4xl font-black text-black uppercase tracking-widest">
						Thanh Toán
					</h1>
				</div>

				<form
					onSubmit={handleSubmit}
					className="flex flex-col lg:flex-row gap-12 lg:gap-20">
					{/* ── Left: Info + Payment ── */}
					<div className="flex-1">
						<div className="mb-12">
							<h2 className="text-lg font-black uppercase tracking-widest text-black mb-6 border-b border-gray-200 pb-3">
								1. Giao hàng
							</h2>
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
								<Field label="Họ và tên">
									<input
										required
										name="fullName"
										value={form.fullName}
										onChange={handleChange}
										placeholder="VD: Nguyễn Văn A"
										className={inputCls}
									/>
								</Field>
								<Field label="Số điện thoại">
									<input
										required
										name="phone"
										value={form.phone}
										onChange={handleChange}
										placeholder="0901 234 567"
										className={inputCls}
									/>
								</Field>
								<div className="sm:col-span-2">
									<Field label="Địa chỉ chi tiết">
										<textarea
											required
											name="address"
											value={form.address}
											onChange={handleChange}
											rows={3}
											placeholder="Số nhà, Tên đường, Phường/Xã, Quận/Huyện, Tỉnh/TP"
											className={`${inputCls} resize-none`}
										/>
									</Field>
								</div>
							</div>
						</div>

						<div>
							<h2 className="text-lg font-black uppercase tracking-widest text-black mb-6 border-b border-gray-200 pb-3">
								2. Thanh toán
							</h2>
							<div className="space-y-4">
								<PayOption
									value="COD"
									title="Thanh toán khi nhận hàng (COD)"
									desc="Thanh toán tiền mặt cho nhân viên giao hàng."
									checked={form.paymentMethod === "COD"}
									onChange={handleChange}
								/>
								<PayOption
									value="Banking"
									title="Chuyển khoản ngân hàng"
									desc="Thông tin chuyển khoản sẽ hiển thị sau khi đặt hàng."
									checked={form.paymentMethod === "Banking"}
									onChange={handleChange}
								/>
							</div>
						</div>
					</div>

					{/* ── Right: Order summary ── */}
					<div className="w-full lg:w-96 shrink-0">
						<div className="bg-gray-50 p-8 border border-gray-100 lg:sticky lg:top-32 rounded-sm">
							<h2 className="text-lg font-black uppercase tracking-widest text-black mb-6 border-b border-gray-200 pb-4">
								Tổng quan đơn hàng
							</h2>

							{/* Items */}
							<div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
								{cartData.cartItems.map((item) => (
									<div
										key={item._id}
										className="flex items-start gap-4">
										<div className="w-16 h-16 bg-white border border-gray-200 shrink-0 relative rounded-sm">
											<img
												src={item.image}
												alt={item.name}
												className="w-full h-full object-cover"
											/>
											<span className="absolute -top-2 -right-2 w-5 h-5 bg-black text-white text-[10px] font-bold flex items-center justify-center rounded-full">
												{item.quantity}
											</span>
										</div>
										<div className="flex-1 min-w-0">
											<p className="text-xs font-bold text-black uppercase tracking-wide line-clamp-2 leading-snug mb-1">
												{item.name}
											</p>
											<p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">
												{item.color} / Size {item.size}
											</p>
											<p className="text-sm font-bold text-black">
												{fmtN(item.price)}đ
											</p>
										</div>
									</div>
								))}
							</div>

							{/* Price breakdown */}
							<div className="border-t border-gray-200 pt-6 space-y-4 text-sm mb-6">
								<div className="flex justify-between">
									<span className="font-bold text-xs uppercase tracking-widest text-gray-500">
										Tạm tính
									</span>
									<span className="font-bold text-black">
										{fmtN(cartData.totalPrice)}đ
									</span>
								</div>
								<div className="flex justify-between">
									<span className="font-bold text-xs uppercase tracking-widest text-gray-500">
										Vận chuyển
									</span>
									<span className="font-bold text-black">
										Miễn phí
									</span>
								</div>
							</div>

							<div className="border-t border-black pt-6 mb-8 flex flex-col gap-1">
								<div className="flex justify-between items-end">
									<span className="text-sm font-black uppercase tracking-widest text-black">
										Tổng cộng
									</span>
									<span className="text-xl font-black text-black">
										{fmt(cartData.totalPrice)}
									</span>
								</div>
							</div>

							<button
								type="submit"
								disabled={loading}
								className="w-full bg-black text-white py-4 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-800 transition-colors disabled:opacity-70 rounded-sm">
								{loading ? (
									<>
										<Spinner /> ĐANG XỬ LÝ...
									</>
								) : (
									"ĐẶT HÀNG"
								)}
							</button>
						</div>
					</div>
				</form>
			</div>
		</div>
	);
};

export default Checkout;
