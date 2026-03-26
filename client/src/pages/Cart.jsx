import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiGetMyCart, apiUpdateCartItem } from "../api/cart";
import { Trash2, ArrowRight, ShoppingBag, Minus, Plus } from "lucide-react";
import toast from "react-hot-toast";

// ── Spinner ──
const Spinner = ({ size = 24, color = "black" }) => (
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
			strokeOpacity="0.2"
		/>
		<path d="M12 2a10 10 0 0 1 10 10" />
	</svg>
);

const fmt = (n) =>
	new Intl.NumberFormat("vi-VN", {
		style: "currency",
		currency: "VND",
	}).format(n);
const fmtShort = (n) => new Intl.NumberFormat("vi-VN").format(n);

const Cart = () => {
	const [cart, setCart] = useState(null);
	const [loading, setLoading] = useState(true);
	const [updatingId, setUpdatingId] = useState(null);
	const navigate = useNavigate();

	useEffect(() => {
		fetchCart();
	}, []);

	const fetchCart = async () => {
		try {
			const res = await apiGetMyCart();
			if (res.success) setCart(res.result);
		} catch (e) {
			console.error("Lỗi lấy giỏ hàng", e);
		} finally {
			setLoading(false);
		}
	};

	const handleUpdateQuantity = async (itemId, newQty) => {
		if (newQty < 0 || updatingId) return;
		setUpdatingId(itemId);
		try {
			const res = await apiUpdateCartItem(itemId, newQty);
			if (res.success) {
				setCart(res.result);
				if (newQty === 0)
					toast.success("Đã xóa sản phẩm khỏi giỏ hàng");
			}
		} catch (e) {
			toast.error(e.response?.data?.message || "Lỗi cập nhật giỏ hàng");
		} finally {
			setUpdatingId(null);
		}
	};

	// ── Loading ──
	if (loading)
		return (
			<div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 bg-white font-sans">
				<Spinner
					size={36}
					color="black"
				/>
				<p className="text-xs font-bold text-gray-400 tracking-[0.2em] uppercase">
					Đang tải...
				</p>
			</div>
		);

	// ── Empty ──
	if (!cart || cart.cartItems.length === 0)
		return (
			<div className="min-h-[70vh] flex items-center justify-center bg-white px-4 font-sans border-t border-gray-100">
				<div className="text-center max-w-sm w-full py-16">
					<ShoppingBag
						size={48}
						className="text-black mx-auto mb-6"
						strokeWidth={1}
					/>
					<h2 className="text-2xl font-black text-black uppercase tracking-wide mb-3">
						Giỏ hàng trống
					</h2>
					<p className="text-gray-500 text-sm mb-8">
						Bạn chưa có sản phẩm nào trong giỏ hàng.
					</p>
					<Link
						to="/shop"
						className="inline-flex items-center gap-3 w-full justify-center bg-black text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors rounded-sm">
						Tiếp tục mua sắm <ArrowRight size={16} />
					</Link>
				</div>
			</div>
		);

	const itemCount = cart.cartItems.reduce((s, i) => s + i.quantity, 0);

	return (
		<div className="bg-white min-h-screen py-12 lg:py-20 font-sans border-t border-gray-100">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* ── Header ── */}
				<div className="mb-12 border-b border-black pb-4 flex items-end justify-between">
					<h1 className="text-3xl md:text-4xl font-black text-black uppercase tracking-widest">
						Giỏ Hàng
					</h1>
					<span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 hidden sm:block">
						{itemCount} Sản phẩm
					</span>
				</div>

				<div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
					{/* ── Items ── */}
					<div className="flex-1">
						<div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-gray-200 mb-6">
							<div className="col-span-6 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">
								Sản phẩm
							</div>
							<div className="col-span-2 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 text-center">
								Đơn giá
							</div>
							<div className="col-span-2 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 text-center">
								Số lượng
							</div>
							<div className="col-span-2 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 text-right">
								Thành tiền
							</div>
						</div>

						<div className="divide-y divide-gray-100">
							{cart.cartItems.map((item) => (
								<div
									key={item._id}
									className="py-6 flex flex-col md:grid md:grid-cols-12 gap-6 md:gap-4 items-center group">
									{/* Info */}
									<div className="col-span-6 flex items-center gap-6 w-full">
										<Link
											to={`/product/${item.product}`}
											className="w-24 h-24 sm:w-28 sm:h-28 overflow-hidden bg-gray-100 shrink-0 rounded-sm">
											<img
												src={item.image}
												alt={item.name}
												className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
											/>
										</Link>
										<div className="min-w-0 flex-1">
											<Link
												to={`/product/${item.product}`}
												className="text-sm sm:text-base font-bold uppercase tracking-wide text-black hover:text-gray-500 transition-colors line-clamp-2 mb-2">
												{item.name}
											</Link>
											<p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-3">
												{item.color} / {item.size}
											</p>
											<button
												onClick={() =>
													handleUpdateQuantity(
														item._id,
														0,
													)
												}
												className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1.5">
												<Trash2 size={12} /> Xóa
											</button>
										</div>
									</div>

									{/* Unit price */}
									<div className="col-span-2 text-center hidden md:block text-sm font-bold text-black">
										{fmtShort(item.price)}đ
									</div>

									{/* Quantity */}
									<div className="col-span-2 flex justify-start md:justify-center w-full md:w-auto">
										<div className="flex items-center border border-gray-300 h-10 rounded-sm">
											<button
												onClick={() =>
													handleUpdateQuantity(
														item._id,
														item.quantity - 1,
													)
												}
												disabled={!!updatingId}
												className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-black disabled:opacity-40 transition-colors">
												<Minus size={14} />
											</button>
											<div className="w-10 h-full flex items-center justify-center border-x border-gray-300 text-sm font-bold text-black">
												{updatingId === item._id ? (
													<Spinner
														size={14}
														color="black"
													/>
												) : (
													item.quantity
												)}
											</div>
											<button
												onClick={() =>
													handleUpdateQuantity(
														item._id,
														item.quantity + 1,
													)
												}
												disabled={!!updatingId}
												className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-black disabled:opacity-40 transition-colors">
												<Plus size={14} />
											</button>
										</div>
									</div>

									{/* Subtotal */}
									<div className="col-span-2 flex justify-between md:justify-end items-center w-full mt-2 md:mt-0">
										<span className="md:hidden text-xs font-bold uppercase tracking-widest text-gray-400">
											Thành tiền:
										</span>
										<span className="text-sm font-bold text-black">
											{fmtShort(
												item.price * item.quantity,
											)}
											đ
										</span>
									</div>
								</div>
							))}
						</div>

						<div className="mt-8 border-t border-gray-100 pt-6">
							<Link
								to="/shop"
								className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black hover:text-gray-500 transition-colors border-b border-black hover:border-gray-500 pb-1">
								<ArrowRight
									size={14}
									className="rotate-180"
								/>{" "}
								Tiếp tục mua sắm
							</Link>
						</div>
					</div>

					{/* ── Summary ── */}
					<div className="w-full lg:w-80 xl:w-96 shrink-0">
						<div className="bg-gray-50 p-8 lg:sticky lg:top-32 rounded-sm border border-gray-100">
							<h2 className="text-lg font-black uppercase tracking-widest text-black mb-8 border-b border-gray-200 pb-4">
								Đơn Hàng
							</h2>

							<div className="space-y-4 mb-6 text-sm">
								<div className="flex justify-between text-gray-600">
									<span className="font-bold uppercase tracking-wider text-xs">
										Tạm tính
									</span>
									<span className="font-bold text-black">
										{fmt(cart.totalPrice)}
									</span>
								</div>
								<div className="flex justify-between text-gray-600">
									<span className="font-bold uppercase tracking-wider text-xs">
										Vận chuyển
									</span>
									<span className="font-bold text-black">
										Miễn phí
									</span>
								</div>
							</div>

							<div className="border-t border-gray-200 pt-6 mb-8 flex flex-col gap-2">
								<div className="flex justify-between items-end">
									<span className="text-sm font-black uppercase tracking-widest text-black">
										Tổng cộng
									</span>
									<span className="text-2xl font-black text-black">
										{fmt(cart.totalPrice)}
									</span>
								</div>
								<p className="text-[10px] text-gray-500 text-right uppercase tracking-widest">
									Đã bao gồm VAT
								</p>
							</div>

							<button
								onClick={() =>
									navigate("/checkout", {
										state: { cartData: cart },
									})
								}
								className="w-full bg-black text-white py-4 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-800 transition-colors rounded-sm">
								Thanh Toán <ArrowRight size={16} />
							</button>

							{/* Trust */}
							<div className="mt-8 space-y-3">
								{[
									"Thanh toán bảo mật",
									"Giao hàng toàn quốc",
									"Đổi trả miễn phí 30 ngày",
								].map((b, i) => (
									<div
										key={i}
										className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-gray-500">
										<div className="w-1.5 h-1.5 bg-gray-300 rounded-full" />{" "}
										{b}
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Cart;
