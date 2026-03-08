import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, Calendar, Clock, Wallet, Banknote, 
  Landmark, ArrowDownCircle, ArrowUpCircle, 
  BarChart3, Coffee, Utensils, Car, Gift, 
  Coins, CreditCard, Tag, History
} from 'lucide-react';
import FinanceSidebar from '../components/Sidebar';

const formatVND = (num) => new Intl.NumberFormat('vi-VN').format(num || 0) + ' ₫';
const demoExpenses = [
  {
    id: 1,
    time: "08/03/2026 08:30",
    category: "Ăn uống",
    amount: 45000,
    note: "Bánh mì + cà phê"
  },
  {
    id: 2,
    time: "08/03/2026 12:15",
    category: "Ăn trưa",
    amount: 65000,
    note: "Cơm văn phòng"
  },
  {
    id: 3,
    time: "07/03/2026 19:20",
    category: "Xăng xe",
    amount: 100000,
    note: "Đổ xăng"
  }
];

const demoIncomes = [
  {
    id: 1,
    time: "08/03/2026 18:00",
    type: "Lương",
    amount: 3000000,
    note: "Lương part-time"
  },
  {
    id: 2,
    time: "05/03/2026 20:10",
    type: "Thưởng",
    amount: 500000,
    note: "Thưởng dự án"
  }
];
export default function ChiTieu() {
  // --- STATE QUẢN LÝ ---
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('vi-VN'));
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Danh mục chi tiêu có Icon (Phần 5)
  const [categories, setCategories] = useState([
    { name: 'Ăn uống', icon: <Utensils size={16} /> },
    { name: 'Cafe', icon: <Coffee size={16} /> },
    { name: 'Di chuyển', icon: <Car size={16} /> },
    { name: 'Quà tặng', icon: <Gift size={16} /> }
  ]);
  const [newCatName, setNewCatName] = useState('');

  // Dữ liệu tiền tệ
  const [initCash, setInitCash] = useState(0);
  const [initBank, setInitBank] = useState(0);
  const [piggyTotal, setPiggyTotal] = useState(0);
  
  // Giả lập tổng chi tiêu để hiển thị (Phần 7)
  const [totalExpenseToday, setTotalExpenseToday] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString('vi-VN')), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* KHU VỰC CHÍNH */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* PHẦN 1: TÊN TIÊU ĐỀ */}
          <section className="flex justify-between items-center">
            <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">
              Sổ Chi Tiêu Chi Tiết
            </h1>
            <Link 
              to="/lichsu" 
              className="p-2 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-all group"
              title="Xem lịch sử chi tiêu"
            >
              <History size={24} className="group-hover:rotate-[-30deg] transition-transform" />
            </Link>
          </section>

          {/* PHẦN 2: THỜI GIAN & CHỌN NGÀY */}
          <section className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 text-emerald-600 font-bold bg-emerald-50 px-4 py-2 rounded-2xl">
              <Clock size={20} />
              <span>{currentTime}</span>
            </div>
            <div className="flex items-center gap-3 flex-1 w-full sm:w-auto border-l-0 sm:border-l pl-0 sm:pl-6">
              <Calendar size={20} className="text-slate-400" />
              <input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="font-bold text-slate-700 outline-none cursor-pointer w-full"
              />
            </div>
          </section>

          {/* PHẦN 3: TỔNG KẾT NHANH (SỐ DƯ & HEO) */}
          <section className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Số dư hiện tại</span>
              <span className="text-lg font-black text-emerald-600">
                {formatVND(Number(initCash) + Number(initBank))}
              </span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Tiền trong heo</span>
              <span className="text-lg font-black text-pink-500">
                {formatVND(piggyTotal)}
              </span>
            </div>
          </section>

          {/* PHẦN 4: NGUỒN VỐN ĐẦU NGÀY */}
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-6">
              <Landmark size={20} className="text-blue-500" />
              <h2 className="font-bold text-sm uppercase tracking-wider text-slate-600">Nguồn Vốn Đầu Ngày</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 ml-1">Tiền mặt</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-slate-400"><Coins size={18} /></span>
                  <input type="number" placeholder="0" className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-400 font-bold" onChange={(e) => setInitCash(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 ml-1">Chuyển khoản</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-slate-400"><CreditCard size={18} /></span>
                  <input type="number" placeholder="0" className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-400 font-bold" onChange={(e) => setInitBank(e.target.value)} />
                </div>
              </div>
            </div>
          </section>

          {/* PHẦN 5: NHẬT KÝ CHI TIÊU (CÓ ICON & LOẠI TIỀN) */}
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-red-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-red-500">
                <ArrowDownCircle size={20} />
                <h2 className="font-bold text-sm uppercase tracking-wider">Nhật Ký Chi Tiêu</h2>
              </div>
              {/* Thêm danh mục nhanh */}
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="Thêm mục..." 
                  className="text-xs px-3 py-2 bg-slate-100 rounded-xl outline-none"
                />
                <button 
                  onClick={() => { if(newCatName) { setCategories([...categories, { name: newCatName, icon: <Tag size={14}/> }]); setNewCatName(''); } }}
                  className="p-2 bg-slate-800 text-white rounded-xl hover:bg-slate-700"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              <select className="px-4 py-3 bg-slate-50 rounded-xl font-bold outline-none border border-transparent focus:border-red-400">
                {categories.map((cat, idx) => (
                  <option key={idx} value={cat.name}>{cat.name}</option>
                ))}
              </select>
              <select className="px-4 py-3 bg-slate-50 rounded-xl font-bold outline-none border border-transparent focus:border-red-400">
                <option value="cash">💵 Tiền mặt</option>
                <option value="bank">💳 Chuyển khoản</option>
              </select>
              <input type="number" placeholder="Số tiền..." className="px-4 py-3 bg-slate-50 rounded-xl outline-none font-black text-red-600 border border-transparent focus:border-red-400 lg:col-span-2" />
            </div>

            <label className="text-sm font-semibold mb-1 text-slate-600">
              Ghi Chú:
            </label>
            <textarea placeholder="Ghi chú chi tiêu..." className="w-full px-4 py-3 bg-slate-50 rounded-xl outline-none mb-4 h-20 resize-none border border-transparent focus:border-red-400"></textarea>
            
            <div className="mb-6  space-y-3 px-2">
              {demoExpenses.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-start bg-white p-4 rounded-2xl border border-slate-100 shadow-sm active:bg-slate-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {item.time}
                      </span>
                    </div>
                    <p className="font-bold text-slate-800 text-base leading-tight">
                      {item.category}
                    </p>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-1 italic">
                      {item.note}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <p className="font-extrabold text-red-500 text-lg tracking-tight">
                      -{item.amount.toLocaleString()}đ
                    </p>
                    
                    <div className="flex gap-4">
                      <button className="text-xs font-semibold text-blue-600 hover:underline">
                        Sửa
                      </button>
                      <button className="text-xs font-semibold text-red-400 hover:underline">
                        Xoá
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full bg-red-500 hover:bg-red-600 text-white font-black py-4 rounded-2xl shadow-lg shadow-red-100 transition-transform active:scale-95">
              Xác Nhận Chi Tiêu
            </button>
          </section>

          {/* PHẦN 6: NHẬT KÝ THU NHẬP (ĐÃ CẬP NHẬT NÚT XÁC NHẬN) */}
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-100">
            <div className="flex items-center gap-2 mb-6 text-emerald-600">
              <ArrowUpCircle size={20} />
              <h2 className="font-bold text-sm uppercase tracking-wider">Nhật Ký Thu Nhập</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              <select className="px-4 py-3 bg-slate-50 rounded-xl font-bold outline-none border border-transparent focus:border-emerald-400">
                <option value="salary">💰 Lương</option>
                <option value="bonus">🎁 Thưởng</option>
              </select>
              <select className="px-4 py-3 bg-slate-50 rounded-xl font-bold outline-none border border-transparent focus:border-emerald-400">
                <option value="cash">💵 Tiền mặt</option>
                <option value="bank">💳 Chuyển khoản</option>
              </select>
              <input type="number" placeholder="Số tiền..." className="px-4 py-3 bg-slate-50 rounded-xl outline-none font-black text-emerald-600 border border-transparent focus:border-emerald-400" />
            </div>
            
            <label className="text-sm font-semibold mb-1 text-slate-600">
              Ghi Chú:
            </label>
            <textarea placeholder="Ghi chú thu nhập..." className="w-full px-4 py-3 bg-slate-50 rounded-xl outline-none mb-4 h-20 resize-none border border-transparent focus:border-emerald-400"></textarea>
            
            <div className="mb-6 space-y-3 px-2">
              {demoIncomes.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm"
                >
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-emerald-600 mb-0.5 uppercase tracking-widest">
                      {item.time}
                    </p>
                    <p className="font-bold text-slate-800 text-base">
                      {item.type}
                    </p>
                    {item.note && (
                      <p className="text-sm text-slate-500 line-clamp-1 mt-0.5">{item.note}</p>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="font-extrabold text-emerald-600 text-lg">
                      +{item.amount.toLocaleString()}đ
                    </p>
                    <div className="inline-block px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full mt-1">
                      THU NHẬP
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4 rounded-2xl shadow-lg shadow-emerald-100 transition-transform active:scale-95">
              Xác Nhận Thu Nhập
            </button>
          </section>

          {/* PHẦN 7: TỔNG NGÀY CHI (TỔNG CỘNG) */}
          <section className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-10 rotate-12"><BarChart3 size={150} /></div>
            
            <div className="relative z-10">
              <h2 className="font-black text-lg uppercase tracking-widest text-slate-400 mb-8 border-l-4 border-yellow-400 pl-4">
                Tổng Kết Ngày {selectedDate.split('-').reverse().join('/')}
              </h2>
              
              <div className="space-y-6">
                <div className="flex justify-between items-center text-slate-300">
                  <span className="font-medium">Tổng chi tiêu:</span>
                  <span className="text-xl font-bold text-red-400">{formatVND(totalExpenseToday)}</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="font-medium">Tổng nuôi heo:</span>
                  <span className="text-xl font-bold text-pink-400">{formatVND(0)}</span>
                </div>
                
                <div className="pt-6 border-t border-slate-700 flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] mb-1">Tổng cộng (Chi + Heo)</span>
                    <span className="text-slate-100 font-medium">Số tiền đã xuất quỹ</span>
                  </div>
                  <span className="text-4xl font-black text-yellow-400 leading-none">
                    {formatVND(totalExpenseToday + 0)}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* SIDEBAR TÁCH BIỆT (PC) */}
        <aside className="lg:col-span-4 hidden lg:block">
          <div className="sticky top-8">
            <FinanceSidebar 
              initCash={initCash} 
              initBank={initBank} 
              piggyTotal={piggyTotal}
              onAddPiggy={(amt) => setPiggyTotal(prev => prev + amt)}
              onResetPiggy={() => setPiggyTotal(0)}
            />
          </div>
        </aside>

        {/* NÚT MỞ SIDEBAR TRÊN MOBILE */}
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden fixed bottom-6 right-6 z-30 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-lg shadow-emerald-200 flex items-center justify-center transition-transform active:scale-90"
        >
          <Wallet size={28} />
        </button>

        {/* SIDEBAR DRAWER MOBILE */}
        {isSidebarOpen && (
          <>
            <div className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
            <div className="fixed top-0 right-0 h-full w-[85vw] max-w-[360px] z-50 bg-white p-6 overflow-y-auto transform transition-transform animate-slide-in">
              <FinanceSidebar 
                initCash={initCash} 
                initBank={initBank} 
                piggyTotal={piggyTotal}
                onAddPiggy={(amt) => setPiggyTotal(prev => prev + amt)}
                onResetPiggy={() => setPiggyTotal(0)}
                onCloseMobile={() => setIsSidebarOpen(false)}
              />
            </div>
          </>
        )}

      </div>
    </div>
  );
}