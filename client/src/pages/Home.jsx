import { Link } from 'react-router-dom';
import { CircleDollarSign, History } from 'lucide-react';

const Home = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 bg-white min-h-[calc(100vh-128px)]">
      
      {/* Lời chào & Tiêu đề */}
      <div className="mb-10 sm:mb-14">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          Bảng điều khiển
        </h1>
        <p className="mt-2 text-sm sm:text-base text-gray-500">
          Chọn một chức năng bên dưới để bắt đầu công việc của bạn.
        </p>
      </div>

      {/* Lưới các chức năng (Grid 2 cột) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        
        {/* 1. Nút chức năng Đang hoạt động (Quản lý chi tiêu) */}
        <Link 
          to="/chitieu" 
          className="group bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-100/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-start"
        >
          {/* Icon */}
          <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <CircleDollarSign size={32} strokeWidth={2} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
            Quản lý chi tiêu
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            Theo dõi, ghi chép thu chi và quản lý các hóa đơn hàng tháng một cách chi tiết.
          </p>
        </Link>

        {/* 2. Nút chức năng Tương lai (Sắp cập nhật) */}
        <div className="relative bg-gray-50/50 p-6 sm:p-8 rounded-2xl border border-dashed border-gray-200 flex flex-col items-start select-none">
          {/* Nhãn "Sắp cập nhật" */}
          <div className="absolute top-6 right-6 bg-gray-200 text-gray-600 text-xs font-bold px-3 py-1 rounded-full">
            Sắp cập nhật
          </div>
          
          {/* Icon */}
          <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 mb-5">
            <History  size={32} strokeWidth={2} />
          </div>
          <h3 className="text-xl font-bold text-gray-400 mb-2">
            Đang cập nhật
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Sẽ được cập nhật trong tương lai
          </p>
        </div>

      </div>
    </div>
  );
};

export default Home;