import { Lock, Mail, MapPin, Phone, User, ArrowRight } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { apiRegister } from "../api/auth";

const Spinner = () => (
  <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <circle cx="12" cy="12" r="10" strokeOpacity="0.2" /><path d="M12 2a10 10 0 0 1 10 10" stroke="white" />
  </svg>
);

const Field = ({ icon: Icon, label, name, type = "text", placeholder, value, onChange, required = true }) => (
  <div className="mb-5">
    <label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-2">
      {label}
    </label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Icon size={16} className="text-gray-400" strokeWidth={1.5} />
      </div>
      <input
        name={name} type={type} required={required} placeholder={placeholder} value={value} onChange={onChange}
        className="w-full bg-transparent border border-gray-300 rounded-sm pl-11 pr-4 py-3 text-sm text-black placeholder-gray-400 outline-none focus:border-black transition-colors"
      />
    </div>
  </div>
);

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", address: "", password: "", confirmPassword: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return toast.error("Mật khẩu xác nhận không khớp!");
    }
    setLoading(true);
    // eslint-disable-next-line no-unused-vars
    const { confirmPassword, ...dataToSend } = formData;
    const response = await apiRegister(dataToSend);
    setLoading(false);

    if (response?.success) {
      toast.success(response.message);
      localStorage.setItem("userInfo", JSON.stringify(response.result));
      localStorage.setItem("token", response.token);
      navigate("/");
    } else {
      toast.error(response?.message || "Đăng ký thất bại");
    }
  };

  return (
    <div className="min-h-screen bg-white flex font-sans">
      
      {/* ── Left Panel ── */}
      <div className="hidden lg:flex w-1/2 bg-black relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,255,255,0.1) 40px, rgba(255,255,255,0.1) 41px)` }} />
        
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2"><path d="M3 14c0 2 1 3 3 3h12c1.5 0 3-1 3-3v-1H3v1z" /><path d="M3 13L6 7l3 2 3-3 3 3 3-2 1 4.5" /></svg>
            </div>
            <span className="text-white text-xl font-black uppercase tracking-widest">ShoesStore</span>
          </Link>
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl lg:text-5xl font-black text-white uppercase tracking-widest leading-tight mb-4">
            Bước vào <br /> thế giới <br /> giày cao cấp
          </h2>
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed mb-10">
            Đăng ký để trải nghiệm bộ sưu tập giày độc quyền, ưu đãi thành viên và giao hàng nhanh toàn quốc.
          </p>

          <div className="space-y-4">
            {["Ưu đãi 10% cho đơn đầu tiên", "Miễn phí vận chuyển", "Truy cập bộ sưu tập giới hạn"].map((text, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-300">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right Form Panel ── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
        <div className="w-full max-w-lg animate-[slideUp_0.4s_ease_both]">
          
          <div className="mb-10">
            <h1 className="text-3xl font-black text-black uppercase tracking-widest mb-2">Đăng Ký</h1>
            <p className="text-sm text-gray-500">Tạo tài khoản để bắt đầu mua sắm</p>
          </div>

          <form onSubmit={handleSubmit}>
            <Field icon={User} label="Họ và tên" name="name" placeholder="VD: Nguyễn Văn A" value={formData.name} onChange={handleChange} />
            <Field icon={Mail} label="Email" name="email" type="email" placeholder="example@email.com" value={formData.email} onChange={handleChange} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
              <Field icon={Phone} label="Số điện thoại" name="phone" placeholder="0901 234 567" value={formData.phone} onChange={handleChange} />
              <Field icon={MapPin} label="Địa chỉ" name="address" placeholder="Quận XYZ, TP. ABC" value={formData.address} onChange={handleChange} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
              <Field icon={Lock} label="Mật khẩu" name="password" type="password" placeholder="Tối thiểu 6 ký tự" value={formData.password} onChange={handleChange} />
              <Field icon={Lock} label="Xác nhận MK" name="confirmPassword" type="password" placeholder="Nhập lại mật khẩu" value={formData.confirmPassword} onChange={handleChange} />
            </div>

            <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-3 bg-black text-white py-4 mt-2 text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-gray-800 transition-colors disabled:opacity-70">
              {loading ? <><Spinner /> ĐANG XỬ LÝ...</> : <>TẠO TÀI KHOẢN <ArrowRight size={16} /></>}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500 mb-2 uppercase tracking-widest font-bold">Đã có tài khoản?</p>
            <Link to="/login" className="text-sm font-black text-black uppercase tracking-widest border-b-2 border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">
              Đăng nhập tại đây
            </Link>
            
            <p className="mt-8 text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed max-w-xs mx-auto">
              Bằng cách đăng ký, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật.
            </p>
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

export default Register;