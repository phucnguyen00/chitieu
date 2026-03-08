import { Link } from 'react-router-dom';
function Login() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-128px)] bg-gray-50 px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8 border border-gray-100">
            
            {/* Tiêu đề */}
            <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Chào mừng trở lại!</h2>
            <p className="text-gray-500 text-sm mt-2">Đăng nhập để tiếp tục</p>
            </div>

            {/* Form */}
            <form className="space-y-5">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                type="email" 
                placeholder="admin@quanlytro.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
                <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                />
            </div>

            {/* Tiện ích: Ghi nhớ đăng nhập & Quên mật khẩu */}
            <div className="flex items-center justify-between mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                <input 
                    type="checkbox" 
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" 
                />
                <span className="text-sm text-gray-600">Ghi nhớ tôi</span>
                </label>
            </div>

            {/* Nút Đăng nhập chính */}
            <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-[0.98] mt-4">
                Đăng nhập
            </button>
            </form>

            {/* Chuyển hướng sang Đăng ký (Sử dụng Link của React Router) */}
            <p className="text-center text-sm text-gray-500 mt-8">
            Chưa có tài khoản? 
            <Link to="/register" className="text-indigo-600 font-semibold ml-1 hover:underline">
                Đăng ký ngay
            </Link>
            </p>
        </div>
        </div>
    );
    };

export default Login;