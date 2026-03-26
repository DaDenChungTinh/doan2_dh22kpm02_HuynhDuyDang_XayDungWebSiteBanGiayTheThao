import React, { useEffect, useState, useRef } from "react";
import { apiGetAllOrdersForAdmin, apiUpdateOrderStatus } from "../../api/admin";
import Pagination from "../../components/Pagination";
import {
	Loader2,
	Search,
	Filter,
	Printer,
	X,
	ChevronDown,
	ShoppingBag,
} from "lucide-react";
import toast from "react-hot-toast";
import { useReactToPrint } from "react-to-print";

const INP =
	"w-full bg-white border border-gray-300 rounded-sm px-4 py-3 text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors";

const STATUS_CFG = {
	Pending: {
		cls: "border border-gray-300 text-gray-600 bg-white",
		dot: "bg-gray-400",
	},
	Processing: {
		cls: "border border-black text-black bg-white",
		dot: "bg-black",
	},
	Shipping: {
		cls: "border-transparent bg-black text-white",
		dot: "bg-white",
	},
	Delivered: {
		cls: "border-transparent bg-gray-100 text-black",
		dot: "bg-green-500",
	},
	Cancelled: {
		cls: "border-transparent bg-red-50 text-red-600",
		dot: "bg-red-500",
	},
};

const fmt = (n) =>
	new Intl.NumberFormat("vi-VN", {
		style: "currency",
		currency: "VND",
	}).format(n);
const fmtN = (n) => new Intl.NumberFormat("vi-VN").format(n);

/* ─── INVOICE TEMPLATE (Đen Trắng, Tối giản cho In A4) ─── */
const InvoiceTemplate = React.forwardRef(({ order }, ref) => {
	if (!order) return null;
	return (
		<div
			ref={ref}
			className="invoice-print-container bg-white text-black"
			style={{
				fontFamily: "Arial, sans-serif",
				padding: "20mm",
				width: "210mm",
				minHeight: "297mm",
				margin: "0 auto",
				boxSizing: "border-box",
			}}>
			{/* Header */}
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					borderBottom: "2px solid #000",
					paddingBottom: "20px",
					marginBottom: "30px",
				}}>
				<div>
					<h1
						style={{
							fontSize: "28px",
							fontWeight: 900,
							textTransform: "uppercase",
							letterSpacing: "2px",
							margin: "0 0 10px 0",
						}}>
						ShoesStore
					</h1>
					<p
						style={{
							fontSize: "12px",
							color: "#333",
							margin: "0 0 4px 0",
						}}>
						123 Nguyễn Văn Linh, P. Tân An, TP. Cần Thơ
					</p>
					<p
						style={{
							fontSize: "12px",
							color: "#333",
							margin: "0 0 4px 0",
						}}>
						Hotline: 1900 123 456
					</p>
					<p style={{ fontSize: "12px", color: "#333", margin: 0 }}>
						Email: support@ShoesStore.vn
					</p>
				</div>
				<div style={{ textAlign: "right" }}>
					<h2
						style={{
							fontSize: "24px",
							fontWeight: 900,
							textTransform: "uppercase",
							margin: "0 0 10px 0",
						}}>
						HÓA ĐƠN
					</h2>
					<p style={{ fontSize: "12px", margin: "0 0 4px 0" }}>
						Mã đơn:{" "}
						<strong>
							#{order._id.substring(0, 8).toUpperCase()}
						</strong>
					</p>
					<p style={{ fontSize: "12px", margin: 0 }}>
						Ngày:{" "}
						{new Date(order.createdAt).toLocaleDateString("vi-VN")}
					</p>
				</div>
			</div>

			{/* Info */}
			<div style={{ display: "flex", gap: "40px", marginBottom: "30px" }}>
				<div style={{ flex: 1 }}>
					<p
						style={{
							fontSize: "10px",
							fontWeight: 700,
							textTransform: "uppercase",
							letterSpacing: "1px",
							borderBottom: "1px solid #eee",
							paddingBottom: "8px",
							marginBottom: "12px",
						}}>
						Thông tin khách hàng
					</p>
					<p style={{ fontSize: "13px", margin: "0 0 6px 0" }}>
						<strong>{order.shippingAddress?.fullName}</strong>
					</p>
					<p style={{ fontSize: "13px", margin: "0 0 6px 0" }}>
						ĐT: {order.shippingAddress?.phone}
					</p>
					<p style={{ fontSize: "13px", margin: 0 }}>
						ĐC: {order.shippingAddress?.address}
					</p>
				</div>
				<div style={{ flex: 1 }}>
					<p
						style={{
							fontSize: "10px",
							fontWeight: 700,
							textTransform: "uppercase",
							letterSpacing: "1px",
							borderBottom: "1px solid #eee",
							paddingBottom: "8px",
							marginBottom: "12px",
						}}>
						Thanh toán
					</p>
					<p style={{ fontSize: "13px", margin: "0 0 6px 0" }}>
						Phương thức: <strong>{order.paymentMethod}</strong>
					</p>
					<p style={{ fontSize: "13px", margin: 0 }}>
						Trạng thái: <strong>{order.status}</strong>
					</p>
				</div>
			</div>

			{/* Table */}
			<table
				style={{
					width: "100%",
					borderCollapse: "collapse",
					marginBottom: "30px",
					fontSize: "13px",
				}}>
				<thead>
					<tr>
						{["STT", "SẢN PHẨM", "SL", "ĐƠN GIÁ", "THÀNH TIỀN"].map(
							(h, i) => (
								<th
									key={h}
									style={{
										padding: "12px 8px",
										borderBottom: "2px solid #000",
										borderTop: "2px solid #000",
										textAlign:
											i >= 2
												? i === 4
													? "right"
													: "center"
												: "left",
										fontSize: "11px",
										letterSpacing: "1px",
									}}>
									{h}
								</th>
							),
						)}
					</tr>
				</thead>
				<tbody>
					{order.orderItems?.map((item, i) => (
						<tr
							key={i}
							style={{ borderBottom: "1px solid #eee" }}>
							<td
								style={{
									padding: "12px 8px",
									textAlign: "center",
								}}>
								{i + 1}
							</td>
							<td style={{ padding: "12px 8px" }}>
								<strong>{item.name}</strong>
								<br />
								<span
									style={{ fontSize: "11px", color: "#666" }}>
									Màu: {item.selectedColor} | Size:{" "}
									{item.selectedSize}
								</span>
							</td>
							<td
								style={{
									padding: "12px 8px",
									textAlign: "center",
								}}>
								{item.qty}
							</td>
							<td
								style={{
									padding: "12px 8px",
									textAlign: "right",
								}}>
								{fmtN(item.price)}đ
							</td>
							<td
								style={{
									padding: "12px 8px",
									textAlign: "right",
									fontWeight: "bold",
								}}>
								{fmtN(item.price * item.qty)}đ
							</td>
						</tr>
					))}
				</tbody>
			</table>

			{/* Total */}
			<div
				style={{
					display: "flex",
					justifyContent: "flex-end",
					marginBottom: "50px",
				}}>
				<div style={{ width: "300px" }}>
					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							padding: "8px 0",
							fontSize: "13px",
							borderBottom: "1px solid #eee",
						}}>
						<span>Tạm tính</span>{" "}
						<span>
							{fmtN(order.itemsPrice || order.totalPrice)}đ
						</span>
					</div>
					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							padding: "8px 0",
							fontSize: "13px",
							borderBottom: "1px solid #eee",
						}}>
						<span>Phí vận chuyển</span>{" "}
						<span>
							{order.shippingPrice === 0
								? "Miễn phí"
								: `${fmtN(order.shippingPrice)}đ`}
						</span>
					</div>
					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							padding: "16px 0",
							marginTop: "4px",
							borderTop: "2px solid #000",
							borderBottom: "2px solid #000",
						}}>
						<span
							style={{
								fontWeight: 900,
								textTransform: "uppercase",
								fontSize: "14px",
							}}>
							TỔNG CỘNG
						</span>
						<span style={{ fontWeight: 900, fontSize: "18px" }}>
							{fmt(order.totalPrice)}
						</span>
					</div>
				</div>
			</div>

			{/* Signature */}
			<div
				style={{
					display: "flex",
					justifyContent: "space-around",
					textAlign: "center",
					fontSize: "12px",
					marginTop: "40px",
				}}>
				<div>
					<p
						style={{
							fontWeight: "bold",
							textTransform: "uppercase",
						}}>
						Người mua hàng
					</p>
					<p
						style={{
							fontStyle: "italic",
							color: "#666",
							marginTop: "4px",
						}}>
						(Ký, ghi rõ họ tên)
					</p>
				</div>
				<div>
					<p
						style={{
							fontWeight: "bold",
							textTransform: "uppercase",
						}}>
						Người bán hàng
					</p>
					<p
						style={{
							fontStyle: "italic",
							color: "#666",
							marginTop: "4px",
						}}>
						(Ký, ghi rõ họ tên)
					</p>
				</div>
			</div>
		</div>
	);
});

const AdminOrders = () => {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searchTerm, setSearchTerm] = useState("");
	const [filterStatus, setFilterStatus] = useState("All");
	const [sort, setSort] = useState("newest");
	const [page, setPage] = useState(1);
	const [selectedOrder, setSelectedOrder] = useState(null);
	const [showInvoice, setShowInvoice] = useState(false);
	const invoiceRef = useRef(null);
	const ITEMS_PER_PAGE = 8;

	const STATUS_OPTIONS = [
		"Pending",
		"Processing",
		"Shipping",
		"Delivered",
		"Cancelled",
	];

	useEffect(() => {
		fetchOrders();
	}, []);

	const fetchOrders = async () => {
		setLoading(true);
		try {
			const res = await apiGetAllOrdersForAdmin();
			if (res.success) setOrders(res.result);
		} catch (error) {
			toast.error("Lỗi lấy đơn hàng");
		} finally {
			setLoading(false);
		}
	};

	const handleStatusChange = async (orderId, newStatus) => {
		try {
			const res = await apiUpdateOrderStatus(orderId, newStatus);
			if (res.success) {
				toast.success("Cập nhật thành công");
				setOrders(
					orders.map((o) =>
						o._id === orderId ? { ...o, status: newStatus } : o,
					),
				);
			}
		} catch (error) {
			toast.error("Cập nhật thất bại");
		}
	};

	const handlePrint = useReactToPrint({
		content: () => invoiceRef.current,
		contentRef: invoiceRef,
		documentTitle: selectedOrder
			? `HoaDon_${selectedOrder._id.substring(0, 8)}`
			: "HoaDon",
	});

	const openInvoice = (order) => {
		setSelectedOrder(order);
		setShowInvoice(true);
	};

	let list = [...orders];
	if (searchTerm)
		list = list.filter(
			(o) =>
				o._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
				(o.shippingAddress?.fullName || "")
					.toLowerCase()
					.includes(searchTerm.toLowerCase()),
		);
	if (filterStatus !== "All")
		list = list.filter((o) => o.status === filterStatus);
	list.sort((a, b) => {
		if (sort === "newest")
			return new Date(b.createdAt) - new Date(a.createdAt);
		if (sort === "oldest")
			return new Date(a.createdAt) - new Date(b.createdAt);
		if (sort === "price_desc") return b.totalPrice - a.totalPrice;
		if (sort === "price_asc") return a.totalPrice - b.totalPrice;
		return 0;
	});
	const totalPages = Math.ceil(list.length / ITEMS_PER_PAGE);
	const paginatedOrders = list.slice(
		(page - 1) * ITEMS_PER_PAGE,
		page * ITEMS_PER_PAGE,
	);

	return (
		<div className="font-sans h-full flex flex-col animate-[fadeUp_0.4s_ease_both]">
			<style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @media print {
          @page { size: A4 portrait; margin: 0 !important; }
          body { margin: 0 !important; padding: 0 !important; background-color: white !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .invoice-print-container { width: 210mm !important; min-height: 297mm !important; padding: 20mm !important; margin: 0 !important; box-shadow: none !important; border: none !important; }
          ::-webkit-scrollbar { display: none; }
        }
      `}</style>

			{/* Header */}
			<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 shrink-0">
				<h2 className="text-2xl font-black text-black uppercase tracking-widest">
					Đơn Hàng
				</h2>
				<div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-sm px-4 py-2">
					<ShoppingBag
						size={16}
						className="text-black"
					/>
					<span className="text-xs font-bold text-black uppercase tracking-widest">
						{orders.length} Giao dịch
					</span>
				</div>
			</div>

			<div className="bg-white border border-gray-200 rounded-sm flex flex-col flex-1 overflow-hidden">
				{/* Filters */}
				<div className="px-6 py-5 border-b border-gray-200 flex flex-col md:flex-row gap-4 bg-gray-50 shrink-0">
					<div className="relative flex-1">
						<Search
							className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
							size={16}
						/>
						<input
							type="text"
							placeholder="Mã đơn, Tên khách hàng..."
							value={searchTerm}
							onChange={(e) => {
								setSearchTerm(e.target.value);
								setPage(1);
							}}
							className={`${INP} pl-11`}
						/>
					</div>

					<div className="relative w-full md:w-48">
						<Filter
							className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
							size={16}
						/>
						<select
							value={filterStatus}
							onChange={(e) => {
								setFilterStatus(e.target.value);
								setPage(1);
							}}
							className={`${INP} appearance-none pl-11 pr-8 cursor-pointer`}>
							<option value="All">Tất cả trạng thái</option>
							{STATUS_OPTIONS.map((st) => (
								<option
									key={st}
									value={st}>
									{st}
								</option>
							))}
						</select>
						<ChevronDown
							size={14}
							className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
						/>
					</div>

					<div className="relative w-full md:w-48">
						<select
							value={sort}
							onChange={(e) => {
								setSort(e.target.value);
								setPage(1);
							}}
							className={`${INP} appearance-none pr-8 cursor-pointer`}>
							<option value="newest">Mới nhất</option>
							<option value="oldest">Cũ nhất</option>
							<option value="price_desc">Giá: Cao → Thấp</option>
							<option value="price_asc">Giá: Thấp → Cao</option>
						</select>
						<ChevronDown
							size={14}
							className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
						/>
					</div>
				</div>

				{/* Table */}
				<div className="overflow-x-auto flex-1">
					<table className="w-full text-sm text-left">
						<thead>
							<tr className="border-b border-gray-200">
								{[
									"Mã Đơn",
									"Khách Hàng",
									"Ngày Đặt",
									"Tổng Tiền",
									"Trạng Thái",
									"",
								].map((h, i) => (
									<th
										key={h}
										className={`px-6 py-4 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 ${i === 5 ? "text-right" : ""}`}>
										{h}
									</th>
								))}
							</tr>
						</thead>
						<tbody className="divide-y divide-gray-100">
							{loading ? (
								<tr>
									<td
										colSpan="6"
										className="text-center py-20">
										<Loader2
											className="animate-spin inline text-black"
											size={28}
										/>
									</td>
								</tr>
							) : paginatedOrders.length === 0 ? (
								<tr>
									<td
										colSpan="6"
										className="text-center py-20">
										<p className="text-gray-400 text-sm">
											Không tìm thấy đơn hàng nào.
										</p>
									</td>
								</tr>
							) : (
								paginatedOrders.map((order) => {
									const scfg =
										STATUS_CFG[order.status] ||
										STATUS_CFG.Pending;
									const locked =
										order.status === "Delivered" ||
										order.status === "Cancelled";
									return (
										<tr
											key={order._id}
											className="hover:bg-gray-50 transition-colors">
											<td className="px-6 py-4">
												<span className="font-mono text-xs font-bold text-gray-600">
													#
													{order._id
														.substring(0, 8)
														.toUpperCase()}
												</span>
											</td>
											<td className="px-6 py-4">
												<p className="font-bold text-black uppercase tracking-wide">
													{
														order.shippingAddress
															?.fullName
													}
												</p>
												<p className="text-[10px] text-gray-500 tracking-widest mt-1">
													{
														order.shippingAddress
															?.phone
													}
												</p>
											</td>
											<td className="px-6 py-4 text-xs font-bold text-gray-400 tracking-widest">
												{new Date(
													order.createdAt,
												).toLocaleDateString("vi-VN")}
											</td>
											<td className="px-6 py-4">
												<span className="font-black text-black">
													{fmt(order.totalPrice)}
												</span>
											</td>
											<td className="px-6 py-4">
												<div className="relative inline-block">
													<select
														value={order.status}
														onChange={(e) =>
															handleStatusChange(
																order._id,
																e.target.value,
															)
														}
														disabled={locked}
														className={`appearance-none text-[10px] font-bold tracking-widest uppercase pl-7 pr-6 py-2 rounded-sm cursor-pointer outline-none transition-colors ${scfg.cls} ${locked ? "opacity-60 cursor-not-allowed" : "hover:opacity-80"}`}>
														{STATUS_OPTIONS.map(
															(st) => (
																<option
																	key={st}
																	value={st}>
																	{st}
																</option>
															),
														)}
													</select>
													<span
														className={`absolute left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${scfg.dot} pointer-events-none`}
													/>
													{!locked && (
														<ChevronDown
															size={12}
															className="absolute right-2 top-1/2 -translate-y-1/2 opacity-50 pointer-events-none"
														/>
													)}
												</div>
											</td>
											<td className="px-6 py-4 text-right">
												<button
													onClick={() =>
														openInvoice(order)
													}
													className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 border border-gray-200 text-black hover:bg-black hover:text-white rounded-sm transition-colors">
													<Printer size={14} />
												</button>
											</td>
										</tr>
									);
								})
							)}
						</tbody>
					</table>
				</div>

				<div className="px-6 py-4 border-t border-gray-200 bg-gray-50 shrink-0">
					<Pagination
						currentPage={page}
						totalPages={totalPages}
						onPageChange={setPage}
					/>
				</div>
			</div>

			{/* ── Modal Invoice ── */}
			{showInvoice && selectedOrder && (
				<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-8">
					<div
						className="absolute inset-0 cursor-pointer"
						onClick={() => setShowInvoice(false)}
					/>

					<div className="relative z-10 flex flex-col w-full max-w-4xl bg-white rounded-sm overflow-hidden h-full max-h-[90vh] animate-[fadeUp_0.2s_ease_both]">
						<div className="shrink-0 px-8 py-5 border-b border-gray-200 flex items-center justify-between bg-gray-50">
							<div className="flex items-center gap-4">
								<Printer
									size={20}
									className="text-black"
								/>
								<h3 className="font-black text-black uppercase tracking-widest text-sm">
									Xem Hóa Đơn
								</h3>
							</div>
							<div className="flex items-center gap-3">
								<button
									onClick={handlePrint}
									className="inline-flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors">
									<Printer size={14} /> In ngay
								</button>
								<button
									onClick={() => setShowInvoice(false)}
									className="w-9 h-9 border border-gray-300 text-gray-500 hover:border-black hover:text-black flex items-center justify-center transition-colors rounded-sm">
									<X size={16} />
								</button>
							</div>
						</div>

						<div className="flex-1 overflow-y-auto py-8 bg-gray-200 flex justify-center custom-scrollbar">
							<InvoiceTemplate
								ref={invoiceRef}
								order={selectedOrder}
							/>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default AdminOrders;
