import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

const INFO_CARDS = [
	{
		Icon: MapPin,
		title: "Địa chỉ",
		lines: ["123 Nguyễn Văn Linh,", "P. Tân An, TP. Cần Thơ"],
	},
	{
		Icon: Phone,
		title: "Điện thoại",
		lines: ["Hotline: 1900 123 456", "CSKH: 0909 123 456"],
	},
	{
		Icon: Mail,
		title: "Email",
		lines: ["support@ShoesStore.vn", "collab@ShoesStore.vn"],
	},
	{
		Icon: Clock,
		title: "Giờ mở cửa",
		lines: ["Thứ 2 – Chủ Nhật", "08:00 AM – 22:00 PM"],
	},
];

const Contact = () => {
	const [loading, setLoading] = useState(false);
	const [form, setForm] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});

	const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

	const handleSubmit = () => {
		if (!form.name || !form.email || !form.subject || !form.message) {
			toast.error("Vui lòng điền đầy đủ thông tin.");
			return;
		}
		setLoading(true);
		setTimeout(() => {
			toast.success("Cảm ơn bạn! Chúng tôi sẽ liên hệ lại sớm nhất.");
			setLoading(false);
			setForm({ name: "", email: "", subject: "", message: "" });
		}, 1500);
	};

	const inputCls =
		"w-full bg-transparent border-b border-gray-300 py-3 text-sm text-black placeholder-gray-400 outline-none transition focus:border-black focus:ring-0 rounded-none";

	return (
		<div className="bg-white font-sans min-h-screen py-16 md:py-24">
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div className="text-center mb-20 animate-[fadeUp_0.4s_ease_both]">
					<p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-4">
						Hỗ trợ 24/7
					</p>
					<h1 className="text-3xl md:text-5xl font-black text-black uppercase tracking-widest mb-6">
						Liên Hệ Với Chúng Tôi
					</h1>
					<p className="text-gray-500 text-sm max-w-lg mx-auto leading-relaxed">
						Đội ngũ ShoesStore luôn sẵn sàng giải đáp mọi thắc mắc
						của bạn về sản phẩm, dịch vụ và đơn hàng.
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
					{/* Left — Info & Banner */}
					<div className="space-y-12 animate-[fadeUp_0.4s_0.1s_ease_both]">
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
							{INFO_CARDS.map(({ Icon, title, lines }) => (
								<div
									key={title}
									className="flex gap-4">
									<div className="w-10 h-10 bg-gray-100 flex items-center justify-center shrink-0 rounded-sm">
										<Icon
											size={18}
											strokeWidth={1.5}
											className="text-black"
										/>
									</div>
									<div>
										<p className="text-sm font-bold uppercase tracking-wider text-black mb-2">
											{title}
										</p>
										{lines.map((l, i) => (
											<p
												key={i}
												className="text-sm text-gray-500 leading-relaxed">
												{l}
											</p>
										))}
									</div>
								</div>
							))}
						</div>

						{/* Decorative block */}
						<div className="bg-black text-white p-10 rounded-sm relative overflow-hidden">
							<div className="relative z-10">
								<p className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400 mb-4">
									ShoesStore
								</p>
								<p className="text-2xl font-black uppercase tracking-wider leading-snug mb-4">
									Mua sắm dễ dàng, <br /> Giao hàng tận nơi.
								</p>
								<p className="text-sm text-gray-400 leading-relaxed font-light">
									Đảm bảo chất lượng, đổi trả linh hoạt trong
									30 ngày. Cam kết sự hài lòng tuyệt đối.
								</p>
							</div>
							{/* Abstract shape */}
							<div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
						</div>
					</div>

					{/* Right — Form */}
					<div className="animate-[fadeUp_0.4s_0.2s_ease_both]">
						<div className="border border-gray-200 p-8 md:p-12 rounded-sm bg-gray-50/50">
							<div className="mb-10 border-b border-gray-200 pb-6">
								<h2 className="text-2xl font-black text-black uppercase tracking-wider mb-2">
									Gửi Lời Nhắn
								</h2>
								<p className="text-sm text-gray-500">
									Chúng tôi sẽ phản hồi trong vòng 24 giờ làm
									việc.
								</p>
							</div>

							<div className="space-y-6">
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
									<div>
										<label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
											Họ và tên
										</label>
										<input
											type="text"
											value={form.name}
											onChange={set("name")}
											className={inputCls}
											placeholder="VD: Nguyễn Văn A"
										/>
									</div>
									<div>
										<label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
											Email
										</label>
										<input
											type="email"
											value={form.email}
											onChange={set("email")}
											className={inputCls}
											placeholder="email@example.com"
										/>
									</div>
								</div>

								<div>
									<label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
										Tiêu đề
									</label>
									<input
										type="text"
										value={form.subject}
										onChange={set("subject")}
										className={inputCls}
										placeholder="Bạn cần hỗ trợ vấn đề gì?"
									/>
								</div>

								<div>
									<label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
										Nội dung
									</label>
									<textarea
										rows={4}
										value={form.message}
										onChange={set("message")}
										className={`${inputCls} resize-none`}
										placeholder="Chi tiết lời nhắn..."
									/>
								</div>

								<button
									onClick={handleSubmit}
									disabled={loading}
									className="w-full flex items-center justify-center gap-3 bg-black text-white font-bold text-xs uppercase tracking-widest py-4 mt-4 hover:bg-gray-800 transition-colors disabled:opacity-70 rounded-sm">
									{loading ? (
										<>
											<span className="animate-spin">
												↻
											</span>{" "}
											Đang gửi...
										</>
									) : (
										<>
											Gửi tin nhắn{" "}
											<ArrowRight size={16} />
										</>
									)}
								</button>
							</div>
						</div>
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

export default Contact;
