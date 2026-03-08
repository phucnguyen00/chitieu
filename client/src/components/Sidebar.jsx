import React, { useState } from 'react';
import { Wallet, PiggyBank, PieChart, PlusCircle, X } from 'lucide-react';

const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN').format(amount || 0) + ' ₫';

export default function FinanceSidebar({ initCash, initBank, piggyTotal, onAddPiggy, onResetPiggy, onCloseMobile }) {
  const [piggyInput, setPiggyInput] = useState('');

  const handleAddPiggy = () => {
    const amount = Number(piggyInput);
    if (amount > 0) {
      onAddPiggy(amount);
      setPiggyInput('');
    }
  };

  return (
    // Thêm pt-8 (padding-top) trên thiết bị nhỏ để đẩy nội dung xuống cân đối
    <div className="flex flex-col gap-6 pt-6 sm:pt-8 lg:pt-0">
      
      {/* HEADER MOBILE & NÚT TẮT (X) */}
      <div className="flex justify-between items-center lg:hidden mb-2">
        <h2 className="text-xl font-extrabold text-gray-800">Tài sản của bạn</h2>
        <button 
          onClick={onCloseMobile} 
          className="p-2.5 bg-gray-200 hover:bg-red-500 hover:text-white rounded-full text-gray-700 transition-all active:scale-90 flex items-center justify-center"
        >
          <X size={22} strokeWidth={2.5} />
        </button>
      </div>

      {/* 1. TỔNG KẾT SỐ DƯ */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 shadow-lg shadow-emerald-200 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-20"><PieChart size={100} /></div>
        
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2 relative z-10">
          <Wallet size={20} /> Tổng Kết Số Dư
        </h2>
        
        <div className="space-y-4 relative z-10">
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex justify-between items-center">
            <span className="text-emerald-50 text-sm font-medium">Tiền Mặt:</span>
            <span className="font-bold text-xl">{formatCurrency(initCash || 0)}</span>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex justify-between items-center">
            <span className="text-emerald-50 text-sm font-medium">Tài Khoản:</span>
            <span className="font-bold text-xl">{formatCurrency(initBank || 0)}</span>
          </div>
          
          <div className="pt-4 mt-2 border-t border-white/20 text-center">
            <span className="block text-emerald-100 text-xs font-bold uppercase tracking-wider mb-1">Tổng Tài Sản Thực Tế</span>
            <span className="text-4xl font-black tracking-tight">
              {formatCurrency(Number(initCash || 0) + Number(initBank || 0))}
            </span>
          </div>
        </div>
      </div>

      {/* 2. NUÔI HEO ĐẤT */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-pink-100">
        <h2 className="text-lg font-bold text-pink-600 mb-5 flex items-center gap-2 border-b border-pink-50 pb-3">
          <PiggyBank size={20} /> Nuôi Heo Đất
        </h2>
        
        <div className="text-center mb-6">
          <span className="block text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Tổng Tiền Trong Heo</span>
          <span className="text-3xl font-black text-pink-500">{formatCurrency(piggyTotal)}</span>
        </div>
        
        <div className="flex flex-col gap-3">
          <input 
            type="number" 
            value={piggyInput}
            onChange={(e) => setPiggyInput(e.target.value)}
            placeholder="Nhập số tiền bỏ heo..." 
            className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none text-pink-600 font-bold placeholder-pink-300 transition-all"
          />
          <button 
            onClick={handleAddPiggy}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-pink-200 active:scale-95 flex justify-center items-center gap-2"
          >
            <PlusCircle size={18} /> Bỏ Heo Ngay
          </button>
          <button 
            onClick={() => {
              if(window.confirm("Bạn muốn đập heo? Số tiền sẽ về 0đ.")) {
                onResetPiggy();
              }
            }} 
            className="mt-2 text-xs font-medium text-pink-400 hover:text-pink-600 underline text-center"
          >
            Đập heo (Reset về 0đ)
          </button>
        </div>
      </div>
      
    </div>
  );
}