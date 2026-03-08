import { Link } from "react-router-dom";

function Header() {
  return (
<header className="bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center">
        
        {/* Logo bên trái */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">BN</span>
          </div>
          <Link to="/" 
            className="text-xl font-bold tracking-tight text-gray-800">
            CHITIEU
          </Link>
        </div>

        {/* Nút Đăng nhập bên phải */}
        <Link 
            to="/login" 
            className="px-5 py-2 text-sm font-semibold text-blue-600 border border-blue-600 rounded-full hover:bg-blue-50 transition-colors duration-200 sm:text-base"          >
            Đăng nhập
        </Link>

      </div>
    </header>
  );
};

export default Header;