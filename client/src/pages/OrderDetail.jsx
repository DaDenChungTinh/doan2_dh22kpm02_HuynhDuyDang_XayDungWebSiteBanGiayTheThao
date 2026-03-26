import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { apiGetOrderDetail } from "../api/order";
import {
	ArrowLeft,
	Package,
	MapPin,
	CreditCard,
	CheckCircle,
	Clock,
	Truck,
	XCircle,
	Banknote,
	Wallet,
	Receipt,
	ShoppingBag,
} from "lucide-react";

/* ─── Helpers ─── */
const Spinner = () => (
	<svg
		className="animate-spin"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		stroke="black"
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

const PAYMENT_CFG = {
	COD: { label: "Thanh toán khi nhận hàng (COD)", Icon: Banknote },
	Paypal: { label: "PayPal", Icon: Wallet },
	Banking: { label: "Chuyển khoản ngân hàng", Icon: CreditCard },
};

const STATUS_CFG = {
	Pending: {
		label: "CHỜ XỬ LÝ",
		Icon: Clock,
		step: 0,
		dot: "bg-gray-400",
		bg: "bg-gray-50 border-gray-200 text-gray-600",
	},
	Shipping: {
		label: "ĐANG GIAO",
		Icon: Truck,
		step: 1,
		dot: "bg-black",
		bg: "bg-black border-black text-white",
	},
	Delivered: {
		label: "ĐÃ GIAO",
		Icon: CheckCircle,
		step: 2,
		dot: "bg-green-500",
		bg: "bg-gray-50 border-gray-200 text-black",
	},
	Cancelled: {
		label: "ĐÃ HỦY",
		Icon: XCircle,
		step: -1,
		dot: "bg-red-500",
		bg: "bg-red-50 border-red-200 text-red-600",
	},
};

const STEPS = [
	{ key: "Pending", label: "ĐẶT HÀNG", Icon: ShoppingBag },
	{ key: "Shipping", label: "ĐANG GIAO", Icon: Truck },
	{ key: "Delivered", label: "HOÀN THÀNH", Icon: CheckCircle },
];

const OrderDetail = () => {
	const { id } = useParams();
	const [order, setOrder] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchOrder = async () => {
			try {
				const res = await apiGetOrderDetail(id);
				if (res.success) setOrder(res.result);
			} catch (error) {
				console.error(error);
			} finally {
				setLoading(false);
			}
		};
		fetchOrder();
	}, [id]);

	if (loading)
		return (
			<div className="min-h-screen flex flex-col items-center justify-center bg-white font-sans gap-4">
				<Spinner />
				<p className="text-xs font-bold text-gray-400 tracking-[0.2em] uppercase">
					Đang tải...
				</p>
			</div>
		);

	if (!order)
		return (
			<div className="min-h-screen flex items-center justify-center bg-white font-sans">
				<div className="text-center">
					<p className="text-gray-500 uppercase tracking-widest text-sm font-bold mb-4">
						Không tìm thấy đơn hàng
					</p>
					<Link
						to="/my-orders"
						className="text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gray-500 transition-colors">
						Quay lại lịch sử
					</Link>
				</div>
			</div>
		);

	const s = STATUS_CFG[order.status] || STATUS_CFG.Pending;
	const payment = PAYMENT_CFG[order.paymentMethod] || {
		label: order.paymentMethod,
		Icon: CreditCard,
	};
	const isCancelled = order.status === "Cancelled";
	const totalQty = order.orderItems.reduce((acc, i) => acc + i.qty, 0);

	return (
		<div className="bg-white min-h-screen py-12 lg:py-20 font-sans border-t border-gray-100">
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Back link */}
				<Link
					to="/my-orders"
					className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black mb-10 transition-colors">
					<ArrowLeft size={16} /> Lịch sử đơn hàng
				</Link>

				{/* ── HERO HEADER ── */}
				<div className="border border-gray-200 rounded-sm mb-12 animate-[slideUp_0.4s_ease_both]">
					<div className="px-6 py-8 md:px-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6 border-b border-gray-100 bg-gray-50">
						<div className="flex items-start gap-4">
							<div className="w-12 h-12 bg-black flex items-center justify-center rounded-sm shrink-0">
								<Package
									size={20}
									className="text-white"
									strokeWidth={1.5}
								/>
							</div>
							<div>
								<p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 mb-1">
									Mã đơn hàng
								</p>
								<h1 className="text-xl md:text-2xl font-black text-black uppercase tracking-wider mb-2">
									#{order._id.slice(-8).toUpperCase()}
								</h1>
								<p className="text-xs font-bold uppercase tracking-widest text-gray-400">
									{new Date(order.createdAt).toLocaleString(
										"vi-VN",
										{
											dateStyle: "medium",
											timeStyle: "short",
										},
									)}
								</p>
							</div>
						</div>

						<div className="flex flex-col sm:items-end gap-3">
							<div
								className={`inline-flex items-center gap-2 px-4 py-2 border text-xs font-bold uppercase tracking-widest rounded-sm ${s.bg}`}>
								<s.Icon
									size={14}
									strokeWidth={2}
								/>{" "}
								{s.label}
							</div>
							<p className="text-xs font-bold uppercase tracking-widest text-gray-500 mt-1">
								{totalQty} Sản phẩm ·{" "}
								<span className="text-black">
									{fmt(order.totalPrice)}
								</span>
							</p>
						</div>
					</div>

					{/* Stepper */}
					{!isCancelled && (
						<div className="px-6 py-10 md:px-16 bg-white">
							<div className="relative flex items-center justify-between">
								<div className="absolute left-0 right-0 top-4 h-px bg-gray-200 mx-8" />
								<div
									className="absolute left-0 top-4 h-px bg-black mx-8 transition-all duration-700"
									style={{
										right:
											s.step === 0
												? "100%"
												: s.step === 1
													? "50%"
													: "0%",
									}}
								/>

								{STEPS.map((step, i) => {
									const done = i < s.step;
									const active = i === s.step;
									return (
										<div
											key={step.key}
											className="relative flex flex-col items-center gap-3 z-10 bg-white px-2">
											<div
												className={`w-8 h-8 rounded-sm border-2 flex items-center justify-center transition-colors duration-500
                        ${done ? "bg-black border-black text-white" : active ? "bg-white border-black text-black" : "bg-white border-gray-200 text-gray-300"}`}>
												<step.Icon
													size={14}
													strokeWidth={2}
												/>
											</div>
											<span
												className={`text-[10px] font-bold tracking-widest uppercase whitespace-nowrap ${active || done ? "text-black" : "text-gray-400"}`}>
												{step.label}
											</span>
										</div>
									);
								})}
							</div>
						</div>
					)}

					{isCancelled && (
						<div className="px-6 py-6 md:px-10 bg-white">
							<p className="text-sm font-bold text-red-500 uppercase tracking-widest flex items-center gap-2">
								<XCircle size={16} /> Đơn hàng này đã bị hủy
							</p>
						</div>
					)}
				</div>

				{/* ── INFO GRID ── */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 animate-[slideUp_0.4s_0.1s_ease_both]">
					{/* Shipping */}
					<div className="border border-gray-200 p-6 md:p-8 rounded-sm">
						<div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
							<MapPin
								size={18}
								className="text-black"
							/>
							<h3 className="text-sm font-black uppercase tracking-widest text-black">
								Giao hàng
							</h3>
						</div>
						<div className="space-y-4">
							<div>
								<p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
									Người nhận
								</p>
								<p className="text-sm font-bold text-black uppercase tracking-wide">
									{order.shippingAddress.fullName}
								</p>
							</div>
							<div>
								<p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
									Điện thoại
								</p>
								<p className="text-sm text-gray-600">
									{order.shippingAddress.phone}
								</p>
							</div>
							<div>
								<p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
									Địa chỉ
								</p>
								<p className="text-sm text-gray-600 leading-relaxed">
									{order.shippingAddress.address}
								</p>
							</div>
						</div>
					</div>

					{/* Payment */}
					<div className="border border-gray-200 p-6 md:p-8 rounded-sm">
						<div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
							<Receipt
								size={18}
								className="text-black"
							/>
							<h3 className="text-sm font-black uppercase tracking-widest text-black">
								Thanh toán
							</h3>
						</div>
						<div className="space-y-4 text-sm text-gray-600">
							<div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-sm mb-6">
								<payment.Icon
									size={16}
									className="text-black shrink-0"
								/>
								<span className="font-bold text-black uppercase tracking-wider text-xs">
									{payment.label}
								</span>
							</div>
							<div className="flex justify-between">
								<span className="font-bold uppercase tracking-widest text-[10px]">
									Tiền hàng
								</span>
								<span className="font-bold text-black">
									{fmt(order.itemsPrice)}
								</span>
							</div>
							<div className="flex justify-between">
								<span className="font-bold uppercase tracking-widest text-[10px]">
									Vận chuyển
								</span>
								<span className="font-bold text-black">
									{order.shippingPrice === 0
										? "MIỄN PHÍ"
										: fmt(order.shippingPrice)}
								</span>
							</div>
							<div className="border-t border-gray-200 pt-4 flex justify-between items-end mt-4">
								<span className="font-black uppercase tracking-widest text-black">
									Tổng cộng
								</span>
								<span className="text-xl font-black text-black">
									{fmt(order.totalPrice)}
								</span>
							</div>
						</div>
					</div>
				</div>

				{/* ── PRODUCT LIST ── */}
				<div className="border border-gray-200 rounded-sm animate-[slideUp_0.4s_0.2s_ease_both]">
					<div className="px-6 py-6 md:px-8 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
						<h3 className="text-sm font-black uppercase tracking-widest text-black">
							Sản phẩm đã mua
						</h3>
						<span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
							{totalQty} Sản phẩm
						</span>
					</div>

					<div className="divide-y divide-gray-100">
						{order.orderItems.map((item, idx) => (
							<div
								key={item._id ?? idx}
								className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center gap-6 group hover:bg-gray-50 transition-colors">
								<div className="w-20 h-20 bg-gray-100 shrink-0 rounded-sm overflow-hidden">
									<img
										src={item.image}
										alt={item.name}
										className="w-full h-full object-cover mix-blend-multiply"
									/>
								</div>
								<div className="flex-1 min-w-0">
									<Link
										to={`/product/${item.product}`}
										className="text-sm md:text-base font-black uppercase tracking-wide text-black hover:text-gray-500 transition-colors line-clamp-2 mb-2">
										{item.name}
									</Link>
									<p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
										MÀU: {item.selectedColor} — SIZE:{" "}
										{item.selectedSize} — SL: {item.qty}
									</p>
									<p className="text-xs font-bold text-gray-400">
										{fmt(item.price)} / đôi
									</p>
								</div>
								<div className="text-right shrink-0 mt-2 sm:mt-0">
									<p className="text-base font-black text-black">
										{fmt(item.price * item.qty)}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>

			<style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
		</div>
	);
};

export default OrderDetail;
