import { Lock, Mail, ArrowRight } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { apiLogin } from "../api/auth";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";

const Spinner = () => (
	<svg
		className="animate-spin"
		width="18"
		height="18"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2.5">
		<circle
			cx="12"
			cy="12"
			r="10"
			strokeOpacity="0.2"
		/>
		<path
			d="M12 2a10 10 0 0 1 10 10"
			stroke="white"
		/>
	</svg>
);

const Field = ({
	icon: Icon,
	label,
	name,
	type = "text",
	placeholder,
	value,
	onChange,
}) => (
	<div className="mb-5">
		<label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-2">
			{label}
		</label>
		<div className="relative">
			<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
				<Icon
					size={16}
					className="text-gray-400"
					strokeWidth={1.5}
				/>
			</div>
			<input
				name={name}
				type={type}
				required
				placeholder={placeholder}
				value={value}
				onChange={onChange}
				className="w-full bg-transparent border border-gray-300 rounded-sm pl-11 pr-4 py-3 text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors"
			/>
		</div>
	</div>
);

const Login = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const [loading, setLoading] = useState(false);
	const [remember, setRemember] = useState(false);
	const [formData, setFormData] = useState({ email: "", password: "" });

	const handleChange = (e) =>
		setFormData({ ...formData, [e.target.name]: e.target.value });

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		const response = await apiLogin(formData);
		setLoading(false);

		if (response?.success) {
			toast.success(response.message);
			dispatch(
				loginSuccess({ user: response.result, token: response.token }),
			);
			navigate("/");
		} else {
			toast.error(response?.message || "Đăng nhập thất bại");
		}
	};

	return (
		<div className="min-h-screen bg-white flex font-sans">
			{/* ── Left Image Panel ── */}
			<div className="hidden lg:flex w-1/2 bg-gray-100 relative overflow-hidden flex-col justify-between p-12">
				<img
					src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80"
					alt="Shoe"
					className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-multiply opacity-80"
				/>
				<div className="absolute inset-0 bg-black/40" />

				<div className="relative z-10">
					<Link
						to="/"
						className="flex items-center gap-3">
						<div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm">
							<svg
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="black"
								strokeWidth="2">
								<path d="M3 14c0 2 1 3 3 3h12c1.5 0 3-1 3-3v-1H3v1z" />
								<path d="M3 13L6 7l3 2 3-3 3 3 3-2 1 4.5" />
							</svg>
						</div>
						<span className="text-white text-xl font-black uppercase tracking-widest">
							ShoesStore
						</span>
					</Link>
				</div>

				<div className="relative z-10">
					<h2 className="text-5xl font-black text-white uppercase tracking-widest leading-tight mb-4">
						Just Do It.
					</h2>
					<p className="text-gray-300 text-sm max-w-sm leading-relaxed">
						Chào mừng trở lại với thế giới của những bước chạy đỉnh
						cao.
					</p>
				</div>
			</div>

			{/* ── Right Form Panel ── */}
			<div className="flex-1 flex items-center justify-center p-6 sm:p-12">
				<div className="w-full max-w-md animate-[slideUp_0.4s_ease_both]">
					<div className="mb-10">
						<h1 className="text-3xl font-black text-black uppercase tracking-widest mb-2">
							Đăng Nhập
						</h1>
						<p className="text-sm text-gray-500">
							Vui lòng điền thông tin để truy cập tài khoản
						</p>
					</div>

					<form onSubmit={handleSubmit}>
						<Field
							icon={Mail}
							label="Email"
							name="email"
							type="email"
							placeholder="example@email.com"
							value={formData.email}
							onChange={handleChange}
						/>
						<Field
							icon={Lock}
							label="Mật khẩu"
							name="password"
							type="password"
							placeholder="Nhập mật khẩu"
							value={formData.password}
							onChange={handleChange}
						/>

						<div className="flex items-center justify-between mb-8">
							<label className="flex items-center gap-2 cursor-pointer group">
								<div
									className={`w-4 h-4 border rounded-sm flex items-center justify-center transition-colors ${remember ? "bg-black border-black" : "border-gray-300 group-hover:border-black"}`}>
									<input
										type="checkbox"
										className="hidden"
										checked={remember}
										onChange={(e) =>
											setRemember(e.target.checked)
										}
									/>
									{remember && (
										<svg
											width="10"
											height="10"
											viewBox="0 0 24 24"
											fill="none"
											stroke="white"
											strokeWidth="3"
											strokeLinecap="round">
											<polyline points="20 6 9 17 4 12" />
										</svg>
									)}
								</div>
								<span className="text-xs font-bold text-gray-500 uppercase tracking-widest group-hover:text-black transition-colors">
									Ghi nhớ
								</span>
							</label>
							<a
								href="#"
								className="text-xs font-bold text-gray-500 uppercase tracking-widest hover:text-black border-b border-transparent hover:border-black transition-all">
								Quên mật khẩu?
							</a>
						</div>

						<button
							type="submit"
							disabled={loading}
							className="w-full flex items-center justify-center gap-3 bg-black text-white py-4 text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-gray-800 transition-colors disabled:opacity-70">
							{loading ? (
								<>
									<Spinner /> ĐANG XỬ LÝ...
								</>
							) : (
								<>
									ĐĂNG NHẬP <ArrowRight size={16} />
								</>
							)}
						</button>
					</form>

					<div className="mt-8 pt-8 border-t border-gray-100 text-center">
						<p className="text-xs text-gray-500 mb-2 uppercase tracking-widest font-bold">
							Chưa có tài khoản?
						</p>
						<Link
							to="/register"
							className="text-sm font-black text-black uppercase tracking-widest border-b-2 border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">
							Tạo tài khoản ngay
						</Link>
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

export default Login;
