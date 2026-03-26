import React, { useState } from "react";
import {
	ShieldCheck,
	RefreshCw,
	Truck,
	Lock,
	ChevronRight,
} from "lucide-react";

const POLICIES = [
	{
		id: "return",
		Icon: RefreshCw,
		label: "Đổi trả",
		sublabel: "30 ngày dễ dàng",
		content: {
			title: "Chính Sách Đổi Trả",
			intro: "Khách hàng có thể đổi trả sản phẩm trong vòng 30 ngày kể từ ngày nhận hàng với các điều kiện sau:",
			items: [
				{
					heading: "Sản phẩm nguyên vẹn",
					detail: "Chưa qua sử dụng, chưa giặt ủi, còn nguyên tem mác và hộp giày (nếu có).",
				},
				{
					heading: "Hóa đơn mua hàng",
					detail: "Giữ lại biên lai hoặc email xác nhận đơn hàng để làm căn cứ đổi trả.",
				},
				{
					heading: "Lỗi nhà sản xuất",
					detail: "Bung keo, đứt chỉ, nhầm size hoặc nhầm màu so với đơn hàng.",
				},
			],
			note: "Phí vận chuyển đổi trả miễn phí nếu lỗi do shop. Khách chịu phí 2 chiều nếu đổi theo nhu cầu.",
		},
	},
	{
		id: "warranty",
		Icon: ShieldCheck,
		label: "Bảo hành",
		sublabel: "12 tháng chính hãng",
		content: {
			title: "Chính Sách Bảo Hành",
			intro: "Tất cả giày thể thao chính hãng mua tại ShoesStore đều được bảo hành keo và chỉ trong 12 tháng.",
			items: [
				{
					heading: "Bung keo đế giày",
					detail: "Bảo hành toàn bộ phần đế và keo dán trong điều kiện sử dụng bình thường.",
				},
				{
					heading: "Đứt chỉ thân giày",
					detail: "Lỗi về chỉ may do sản xuất được bảo hành không giới hạn số lần.",
				},
			],
			note: "Từ chối bảo hành: Rách do vật sắc nhọn, ngâm nước lâu ngày, để nhiệt độ cao, hoặc hàng Sale > 50%.",
		},
	},
	{
		id: "shipping",
		Icon: Truck,
		label: "Vận chuyển",
		sublabel: "Giao nhanh toàn quốc",
		content: {
			title: "Chính Sách Vận Chuyển",
			intro: "ShoesStore hợp tác với các đơn vị vận chuyển uy tín để giao hàng nhanh chóng nhất.",
			items: [
				{
					heading: "Nội thành",
					detail: "Giao trong 24 giờ. Phí đồng giá 20.000đ.",
				},
				{
					heading: "Ngoại thành & Các tỉnh",
					detail: "Giao từ 2–4 ngày. Phí đồng giá 35.000đ.",
				},
				{
					heading: "Miễn phí vận chuyển",
					detail: "Áp dụng cho mọi đơn hàng có giá trị trên 2.000.000đ.",
				},
			],
			note: "Thời gian giao hàng có thể thay đổi vào các dịp lễ, tết. Chúng tôi sẽ thông báo khi có phát sinh.",
		},
	},
	{
		id: "privacy",
		Icon: Lock,
		label: "Bảo mật",
		sublabel: "Dữ liệu an toàn",
		content: {
			title: "Bảo Mật Thông Tin",
			intro: "Bảo vệ thông tin cá nhân của khách hàng là ưu tiên hàng đầu tại ShoesStore.",
			items: [
				{
					heading: "Thu thập có mục đích",
					detail: "Chỉ thu thập Tên, SĐT và Địa chỉ để phục vụ giao hàng.",
				},
				{
					heading: "Không bán dữ liệu",
					detail: "Tuyệt đối không mua bán, trao đổi thông tin với bên thứ 3.",
				},
				{
					heading: "Lưu trữ an toàn",
					detail: "Dữ liệu được mã hóa và lưu trữ trên hệ thống bảo mật cao.",
				},
			],
			note: "Yêu cầu xóa dữ liệu cá nhân bất kỳ lúc nào qua email support@ShoesStore.vn.",
		},
	},
];

const Policy = () => {
	const [activeTab, setActiveTab] = useState("return");
	const active = POLICIES.find((p) => p.id === activeTab);

	return (
		<div className="bg-white min-h-screen py-16 md:py-24 font-sans">
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div className="text-center mb-16 animate-[fadeUp_0.4s_ease_both]">
					<p className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400 mb-4">
						ShoesStore
					</p>
					<h1 className="text-3xl md:text-5xl font-black text-black uppercase tracking-widest mb-6">
						Trung Tâm Chính Sách
					</h1>
					<p className="text-gray-500 text-sm max-w-xl mx-auto">
						Mua sắm an tâm với các chính sách minh bạch và công bằng
						dành cho mọi khách hàng.
					</p>
				</div>

				<div className="flex flex-col lg:flex-row gap-10">
					{/* Sidebar Tabs */}
					<div className="w-full lg:w-72 shrink-0 animate-[fadeUp_0.4s_0.1s_ease_both]">
						<div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
							{POLICIES.map((p) => {
								const isActive = p.id === activeTab;
								return (
									<button
										key={p.id}
										onClick={() => setActiveTab(p.id)}
										className={`text-left p-5 border transition-all duration-300 rounded-sm flex items-center justify-between group
                    ${isActive ? "border-black bg-black text-white" : "border-gray-200 bg-white hover:border-gray-400 text-black"}`}>
										<div className="flex items-center gap-4">
											<p.Icon
												size={18}
												strokeWidth={isActive ? 2 : 1.5}
												className={
													isActive
														? "text-white"
														: "text-gray-500 group-hover:text-black transition-colors"
												}
											/>
											<div>
												<p
													className={`text-sm font-black uppercase tracking-widest ${isActive ? "text-white" : "text-black"}`}>
													{p.label}
												</p>
												<p
													className={`text-[10px] uppercase tracking-widest mt-1 ${isActive ? "text-gray-300" : "text-gray-400"}`}>
													{p.sublabel}
												</p>
											</div>
										</div>
										{isActive && (
											<ChevronRight
												size={16}
												className="text-white hidden lg:block"
											/>
										)}
									</button>
								);
							})}
						</div>
					</div>

					{/* Content Panel */}
					<div className="flex-1 animate-[fadeUp_0.4s_0.2s_ease_both]">
						{active && (
							<div
								key={active.id}
								className="border border-gray-200 rounded-sm bg-white p-8 md:p-12">
								<div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-6">
									<div className="w-12 h-12 bg-black flex items-center justify-center rounded-sm shrink-0">
										<active.Icon
											size={20}
											className="text-white"
											strokeWidth={1.5}
										/>
									</div>
									<div>
										<h2 className="text-2xl font-black text-black uppercase tracking-widest">
											{active.content.title}
										</h2>
									</div>
								</div>

								<div className="space-y-8">
									<p className="text-gray-600 text-sm leading-relaxed">
										{active.content.intro}
									</p>

									<div className="space-y-6">
										{active.content.items.map((item, i) => (
											<div
												key={i}
												className="p-6 border border-gray-200 bg-gray-50 rounded-sm">
												<div className="flex items-center gap-4 mb-3">
													<span className="text-2xl font-black text-gray-300">
														0{i + 1}
													</span>
													<p className="text-sm font-black text-black uppercase tracking-widest">
														{item.heading}
													</p>
												</div>
												<p className="text-sm text-gray-600 leading-relaxed pl-12">
													{item.detail}
												</p>
											</div>
										))}
									</div>

									<div className="p-5 border-l-4 border-black bg-gray-50">
										<p className="text-xs text-black font-bold uppercase tracking-widest mb-1">
											Lưu ý
										</p>
										<p className="text-sm text-gray-600 leading-relaxed">
											{active.content.note}
										</p>
									</div>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>

			<style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
		</div>
	);
};

export default Policy;
