import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { apiGetProductDetail } from "../api/product";
import { apiAddToCart } from "../api/cart";
import {
	Star,
	Truck,
	ShieldCheck,
	Minus,
	Plus,
	ChevronRight,
} from "lucide-react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { apiGetProductReviews, apiCreateReview } from "../api/review";

/* ─── Helpers ───────────────────────────────────────────────────────────────── */
const Spinner = ({ size = 22, color = "black" }) => (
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
		<path
			d="M12 2a10 10 0 0 1 10 10"
			stroke={color}
		/>
	</svg>
);
const fmt = (n) =>
	new Intl.NumberFormat("vi-VN", {
		style: "currency",
		currency: "VND",
	}).format(n);

/* ─────────────────────────────────────────────────────────────────────────────
   PRODUCT DETAIL
───────────────────────────────────────────────────────────────────────────── */
const ProductDetail = () => {
	const { slug } = useParams();
	const navigate = useNavigate();
	const { isLoggedIn, user: currentUser } = useSelector(
		(state) => state.auth,
	);

	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const [selectedVariant, setSelectedVariant] = useState(null);
	const [selectedSize, setSelectedSize] = useState(null);
	const [quantity, setQuantity] = useState(1);
	const [activeImage, setActiveImage] = useState("");
	const [addingCart, setAddingCart] = useState(false);

	const [reviews, setReviews] = useState([]);
	const [rating, setRating] = useState(5);
	const [comment, setComment] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [hoverStar, setHoverStar] = useState(0);

	/* ─── Fetch product ─── */
	useEffect(() => {
		const fetch = async () => {
			try {
				const res = await apiGetProductDetail(slug);
				if (res.success) {
					setProduct(res.result);
					if (res.result.variants?.length > 0) {
						const v = res.result.variants[0];
						setSelectedVariant(v);
						setActiveImage(v.images[0]);
					}
				}
			} catch (error) {
				console.error(error);
				toast.error("Lỗi tải sản phẩm");
			} finally {
				setLoading(false);
			}
		};
		fetch();
	}, [slug]);

	/* ─── Fetch reviews ─── */
	useEffect(() => {
		if (!product?._id) return;
		(async () => {
			try {
				const r = await apiGetProductReviews(product._id);
				if (r.success) setReviews(r.result);
			} catch (e) {
				console.error("Lỗi lấy đánh giá", e);
			}
		})();
	}, [product?._id]);

	const handleColorChange = (v) => {
		setSelectedVariant(v);
		setActiveImage(v.images[0]);
		setSelectedSize(null);
		setQuantity(1);
	};

	const handleAddToCart = async () => {
		if (!isLoggedIn) {
			toast.error("Vui lòng đăng nhập để mua hàng");
			return navigate("/login");
		}
		if (!selectedSize) return toast.error("Vui lòng chọn Size");
		setAddingCart(true);
		try {
			const res = await apiAddToCart({
				productId: product._id,
				color: selectedVariant.color,
				size: selectedSize.size,
				quantity,
			});
			if (res.success) toast.success("Đã thêm vào giỏ hàng!");
		} catch (error) {
			toast.error(error.response?.data?.message || "Lỗi thêm giỏ hàng");
		} finally {
			setAddingCart(false);
		}
	};

	const handleSubmitReview = async (e) => {
		e.preventDefault();
		if (!isLoggedIn) {
			toast.error("Vui lòng đăng nhập để đánh giá");
			return navigate("/login");
		}
		if (comment.trim().length < 10)
			return toast.error("Vui lòng nhập đánh giá dài ít nhất 10 ký tự.");
		setIsSubmitting(true);
		try {
			const res = await apiCreateReview(product._id, { rating, comment });
			if (res.success) {
				toast.success("Cảm ơn bạn đã đánh giá!");
				setComment("");
				setRating(5);
				const r = await apiGetProductReviews(product._id);
				if (r.success) setReviews(r.result);
			} else toast.error(res.message || "Lỗi gửi đánh giá");
		} catch (error) {
			toast.error(error.response?.data?.message || "Lỗi gửi đánh giá");
		} finally {
			setIsSubmitting(false);
		}
	};

	const hasReviewed = reviews.some(
		(r) => r.user?._id === currentUser?._id || r.user === currentUser?._id,
	);

	/* ─── Loading ─── */
	if (loading)
		return (
			<div className="min-h-screen flex flex-col items-center justify-center bg-white font-sans gap-4">
				<Spinner
					size={36}
					color="black"
				/>{" "}
				<p className="text-xs font-bold text-gray-400 tracking-[0.2em] uppercase">
					Đang tải...
				</p>
			</div>
		);

	if (!product)
		return (
			<div className="min-h-screen flex items-center justify-center bg-white font-sans">
				<p className="text-gray-500 uppercase tracking-widest text-sm font-bold">
					Sản phẩm không tồn tại
				</p>
			</div>
		);

	const avgRating = product.rating || 0;

	return (
		<div className="bg-white min-h-screen font-sans">
			{/* ── Breadcrumb ── */}
			<div className="border-b border-gray-100 py-4">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
					<Link
						to="/"
						className="hover:text-black transition-colors">
						Trang chủ
					</Link>
					<ChevronRight size={12} />
					<Link
						to="/shop"
						className="hover:text-black transition-colors">
						Cửa hàng
					</Link>
					<ChevronRight size={12} />
					<span className="text-black truncate">{product.name}</span>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
				{/* ── Product section ── */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
					{/* ─── Gallery ─── */}
					<div className="space-y-4">
						{/* Main image */}
						<div className="aspect-[4/5] overflow-hidden bg-gray-100 relative group rounded-sm">
							<img
								src={activeImage}
								alt={product.name}
								className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
							/>
							{product.category?.name && (
								<div className="absolute top-4 left-4 bg-black text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-sm">
									{product.category.name}
								</div>
							)}
						</div>

						{/* Thumbnails */}
						{selectedVariant?.images?.length > 1 && (
							<div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
								{selectedVariant.images.map((img, idx) => (
									<button
										key={idx}
										onClick={() => setActiveImage(img)}
										className={`shrink-0 w-24 h-24 overflow-hidden border bg-gray-100 rounded-sm transition-all duration-200 ${activeImage === img ? "border-black" : "border-transparent opacity-60 hover:opacity-100"}`}>
										<img
											src={img}
											alt={`thumb-${idx}`}
											className="w-full h-full object-cover"
										/>
									</button>
								))}
							</div>
						)}
					</div>

					{/* ─── Info panel ─── */}
					<div className="flex flex-col">
						{/* Rating pill */}
						{avgRating > 0 && (
							<div className="flex items-center gap-3 mb-4">
								<div className="flex items-center gap-1">
									{[...Array(5)].map((_, i) => (
										<Star
											key={i}
											size={14}
											className={
												i < Math.round(avgRating)
													? "text-black fill-black"
													: "text-gray-200"
											}
										/>
									))}
								</div>
								<span className="text-[10px] font-bold tracking-widest uppercase text-gray-500">
									({product.numReviews} Đánh giá)
								</span>
							</div>
						)}

						{/* Name */}
						<h1 className="text-3xl lg:text-4xl font-black text-black uppercase tracking-wide leading-tight mb-4">
							{product.name}
						</h1>

						{/* Price */}
						<div className="flex items-baseline gap-4 mb-8">
							<span className="text-2xl font-bold text-black">
								{fmt(product.price)}
							</span>
							{product.originalPrice > product.price && (
								<span className="text-gray-400 text-sm line-through">
									{fmt(product.originalPrice)}
								</span>
							)}
						</div>

						{/* Description */}
						<p className="text-gray-600 text-sm leading-relaxed mb-10 pb-10 border-b border-gray-200">
							{product.description}
						</p>

						{/* ── Color selector ── */}
						<div className="mb-8">
							<p className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4">
								Màu sắc:{" "}
								<span className="text-black">
									{selectedVariant?.color}
								</span>
							</p>
							<div className="flex items-center gap-3 flex-wrap">
								{product.variants.map((v) => (
									<button
										key={v._id}
										onClick={() => handleColorChange(v)}
										title={v.color}
										className={`w-10 h-10 border transition-all duration-200 rounded-sm focus:outline-none ${selectedVariant?._id === v._id ? "border-black p-1" : "border-gray-200"}`}>
										<div
											className="w-full h-full rounded-sm"
											style={{
												backgroundColor:
													v.hexCode || "#ccc",
											}}
										/>
									</button>
								))}
							</div>
						</div>

						{/* ── Size selector ── */}
						<div className="mb-10">
							<div className="flex justify-between items-center mb-4">
								<p className="text-xs font-bold tracking-widest uppercase text-gray-500">
									Kích thước
								</p>
								<span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 underline cursor-pointer hover:text-black">
									Hướng dẫn chọn size
								</span>
							</div>
							<div className="flex flex-wrap gap-3">
								{selectedVariant?.sizes.map((s) => (
									<button
										key={s._id}
										onClick={() => setSelectedSize(s)}
										disabled={s.quantity === 0}
										className={`w-16 h-12 border text-sm font-bold transition-all duration-200 rounded-sm
                    ${selectedSize?._id === s._id ? "border-black bg-black text-white" : "border-gray-200 text-black hover:border-black"}
                    ${s.quantity === 0 ? "opacity-30 cursor-not-allowed bg-gray-50 border-gray-200 hover:border-gray-200" : ""}`}>
										{s.size}
									</button>
								))}
							</div>
							{selectedSize && (
								<p className="text-xs text-gray-500 mt-3 font-medium">
									Chỉ còn{" "}
									<span className="font-bold text-black">
										{selectedSize.quantity}
									</span>{" "}
									sản phẩm
								</p>
							)}
						</div>

						{/* ── Qty + Add to cart ── */}
						<div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
							{/* Qty */}
							<div className="flex items-center border border-gray-300 h-14 w-full sm:w-36 shrink-0 rounded-sm">
								<button
									onClick={() =>
										setQuantity(Math.max(1, quantity - 1))
									}
									className="flex-1 h-full flex items-center justify-center text-gray-500 hover:text-black transition-colors">
									<Minus size={16} />
								</button>
								<span className="w-12 text-center text-sm font-bold text-black border-x border-gray-300 h-full flex items-center justify-center">
									{quantity}
								</span>
								<button
									onClick={() =>
										setQuantity(
											Math.min(
												selectedSize?.quantity || 99,
												quantity + 1,
											),
										)
									}
									className="flex-1 h-full flex items-center justify-center text-gray-500 hover:text-black transition-colors">
									<Plus size={16} />
								</button>
							</div>

							{/* Add to cart */}
							<button
								onClick={handleAddToCart}
								disabled={
									!selectedSize ||
									selectedSize?.quantity === 0 ||
									addingCart
								}
								className="flex-1 h-14 bg-black text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-sm">
								{addingCart ? (
									<>
										<Spinner
											size={16}
											color="white"
										/>{" "}
										ĐANG THÊM...
									</>
								) : selectedSize?.quantity === 0 ? (
									"HẾT HÀNG"
								) : (
									"THÊM VÀO GIỎ HÀNG"
								)}
							</button>
						</div>

						{/* ── Policies ── */}
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
							{[
								{ Icon: Truck, text: "Miễn phí vận chuyển" },
								{
									Icon: ShieldCheck,
									text: "Bảo hành 12 tháng",
								},
							].map(({ Icon, text }, i) => (
								<div
									key={i}
									className="flex items-center gap-3 p-4 border border-gray-200 rounded-sm bg-gray-50">
									<Icon
										size={18}
										className="text-black"
										strokeWidth={1.5}
									/>
									<span className="text-xs font-bold uppercase tracking-wider text-black">
										{text}
									</span>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* ── Reviews section ── */}
				<div className="border-t border-black pt-16">
					<div className="mb-12 flex items-baseline gap-4">
						<h2 className="text-2xl font-black text-black uppercase tracking-wide">
							Đánh giá sản phẩm
						</h2>
						{reviews.length > 0 && (
							<span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
								({reviews.length})
							</span>
						)}
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
						{/* ─── Write review ─── */}
						<div className="lg:col-span-5">
							<h3 className="text-xs font-bold tracking-widest uppercase text-black mb-6">
								Viết đánh giá của bạn
							</h3>

							{!isLoggedIn ? (
								<div className="bg-gray-50 border border-gray-200 p-8 text-center rounded-sm">
									<Star
										size={24}
										className="text-black mx-auto mb-4"
										strokeWidth={1.5}
									/>
									<p className="text-gray-500 text-sm mb-6">
										Vui lòng đăng nhập để viết đánh giá.
									</p>
									<button
										onClick={() => navigate("/login")}
										className="border border-black text-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors rounded-sm">
										Đăng nhập
									</button>
								</div>
							) : hasReviewed ? (
								<div className="bg-gray-100 border border-gray-200 p-6 text-center rounded-sm">
									<p className="text-black text-sm font-bold">
										Bạn đã đánh giá sản phẩm này rồi. Cảm ơn
										phản hồi của bạn!
									</p>
								</div>
							) : (
								<form
									onSubmit={handleSubmitReview}
									className="space-y-6 border border-gray-200 p-6 rounded-sm bg-white">
									<div>
										<p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-3">
											Chọn số sao
										</p>
										<div className="flex gap-2">
											{[1, 2, 3, 4, 5].map((star) => (
												<button
													key={star}
													type="button"
													onClick={() =>
														setRating(star)
													}
													onMouseEnter={() =>
														setHoverStar(star)
													}
													onMouseLeave={() =>
														setHoverStar(0)
													}
													className="focus:outline-none">
													<Star
														size={24}
														strokeWidth={1}
														className={`${star <= (hoverStar || rating) ? "text-amber-400 fill-amber-400" : "text-gray-300"} transition-colors`}
													/>
												</button>
											))}
										</div>
									</div>

									<div>
										<p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-3">
											Nội dung đánh giá
										</p>
										<textarea
											rows={4}
											value={comment}
											onChange={(e) =>
												setComment(e.target.value)
											}
											placeholder="Chia sẻ cảm nhận của bạn (tối thiểu 10 ký tự)..."
											className="w-full px-4 py-3 bg-transparent border border-gray-300 text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors resize-none rounded-sm"
										/>
									</div>

									<button
										type="submit"
										disabled={isSubmitting}
										className="w-full px-6 py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors disabled:opacity-50 rounded-sm">
										{isSubmitting ? (
											<span className="flex items-center justify-center gap-2">
												<Spinner
													size={14}
													color="white"
												/>{" "}
												Đang gửi
											</span>
										) : (
											"Gửi đánh giá"
										)}
									</button>
								</form>
							)}
						</div>

						{/* ─── Review list ─── */}
						<div className="lg:col-span-7">
							<h3 className="text-xs font-bold tracking-widest uppercase text-black mb-6">
								Nhận xét
							</h3>

							{reviews.length === 0 ? (
								<p className="text-gray-400 text-sm italic">
									Chưa có đánh giá nào cho sản phẩm này.
								</p>
							) : (
								<div className="space-y-6 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin">
									{reviews.map((rev) => (
										<div
											key={rev._id}
											className="border-b border-gray-100 pb-6 last:border-0">
											<div className="flex items-start justify-between gap-4 mb-3">
												<div>
													<p className="text-sm font-bold text-black uppercase tracking-wider mb-1">
														{rev.user?.name ||
															"Khách hàng"}
													</p>
													<div className="flex items-center gap-1">
														{[...Array(5)].map(
															(_, i) => (
																<Star
																	key={i}
																	size={12}
																	strokeWidth={
																		1
																	}
																	className={
																		i <
																		rev.rating
																			? "text-amber-400 fill-amber-400"
																			: "text-gray-200"
																	}
																/>
															),
														)}
													</div>
												</div>
												<span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">
													{new Date(
														rev.createdAt,
													).toLocaleDateString(
														"vi-VN",
													)}
												</span>
											</div>
											<p className="text-sm text-gray-600 leading-relaxed">
												{rev.comment}
											</p>
										</div>
									))}
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProductDetail;
