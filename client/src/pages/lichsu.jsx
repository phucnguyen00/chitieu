import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, Calendar, Wallet, CreditCard, 
  ArrowDownCircle, ArrowUpCircle, PiggyBank, 
  ChevronDown, ChevronUp, X, Clock, Edit3
} from 'lucide-react';

const formatVND = (num) => new Intl.NumberFormat('vi-VN').format(num || 0) + ' ₫';

export default function LichSu() {
  const [searchDate, setSearchDate] = useState('');
  const [openDays, setOpenDays] = useState({ 0: true });

  // DỮ LIỆU MẪU (Với ghi chú cực dài để test)
  const [historyData] = useState([
    {
      date: '2026-03-07',
      displayDate: '07/03/2026',
      initCash: 500000,
      initBank: 2500000,
      incomes: [
        { id: 1, category: 'Lương', source: 'bank', amount: 15500000, note: 'Lương tháng này đã trừ bảo hiểm và tiền đi trễ 2 buổi do kẹt xe ở ngã tư.', time: '08:15' }
      ],
      expenses: [
        { id: 1, category: 'Ăn uống', icon: '🍜', source: 'cash', cost: 50000, note: 'Phở bò gân đặc biệt quán cô Mai. Mua thêm 2 ly trà đá, 1 đĩa quẩy và mua mang về thêm 1 hộp cho người nhà. Đồ ăn hâm nóng lại vẫn ngon.', time: '07:30' },
        { id: 2, category: 'Đổ xăng', icon: '⛽', source: 'cash', cost: 65000, note: '', time: '17:45' } // Không có ghi chú
      ],
      piggySavings: [{ id: 1, amount: 5000, note: 'Tiền thối lại thừa nhét ống heo luôn cho chẵn', time: '07:35' }]
    }
  ]);

  const calculateDailyBalance = (day) => {
    const totalIncome = day.incomes.reduce((sum, i) => sum + i.amount, 0);
    const totalExpense = day.expenses.reduce((sum, e) => sum + e.cost, 0);
    return (day.initCash + day.initBank + totalIncome) - totalExpense;
  };

  const grandTotalBalance = historyData.reduce((sum, day) => sum + calculateDailyBalance(day), 0);

  const toggleDay = (index) => {
    setOpenDays(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const filteredData = searchDate 
    ? historyData.filter(day => day.date === searchDate) 
    : historyData;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-3 sm:p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-5">
        
        {/* HEADER */}
        <header className="flex items-center gap-3 sm:gap-4">
          <Link to="/chitieu" className="p-2 sm:p-3 bg-white border border-slate-200 rounded-[1rem] sm:rounded-2xl text-slate-600 hover:text-blue-600 transition-all shadow-sm">
            <ArrowLeft size={20} className="sm:w-6 sm:h-6" />
          </Link>
          <h1 className="text-lg sm:text-2xl font-black text-slate-800 uppercase tracking-tight">Lịch Sử Chi Tiêu</h1>
        </header>

        {/* TỔNG TÀI SẢN & LỌC NGÀY */}
        <section className="bg-white p-4 sm:p-5 rounded-[1.25rem] sm:rounded-[1.5rem] shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left w-full sm:w-auto">
            <span className="text-[10px] sm:text-[11px] font-black uppercase text-slate-400 tracking-[0.2em] mb-1">Tổng tài sản thực tế</span>
            <span className="text-2xl sm:text-3xl md:text-4xl font-black text-emerald-600 tracking-tighter leading-none">{formatVND(grandTotalBalance)}</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-100 w-full sm:w-auto">
            <Calendar size={16} className="ml-2 text-slate-400 shrink-0" />
            <input 
              type="date" 
              value={searchDate}
              onChange={(e) => setSearchDate(e.target.value)}
              className="bg-transparent font-bold text-slate-700 outline-none cursor-pointer text-xs sm:text-sm flex-1"
            />
            {searchDate && <button onClick={() => setSearchDate('')} className="p-1 text-red-500 shrink-0"><X size={16}/></button>}
          </div>
        </section>

        {/* DANH SÁCH LỊCH SỬ */}
        <div className="space-y-4">
          {filteredData.map((day, index) => (
            <div key={index} className="bg-white rounded-[1.25rem] sm:rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden">
              
              {/* THANH NGÀY THÁNG */}
              <button 
                onClick={() => toggleDay(index)}
                className="w-full flex items-center justify-between p-4 sm:p-5 bg-slate-800 text-white"
              >
                <div className="flex items-center gap-3 sm:gap-4 text-left">
                  <div className="p-2 bg-slate-700 rounded-xl text-yellow-400 shrink-0"><Calendar size={18} className="sm:w-5 sm:h-5"/></div>
                  <div>
                    <span className="block font-black text-sm sm:text-base">{day.displayDate}</span>
                    <span className="text-[10px] sm:text-xs font-bold text-emerald-400 uppercase tracking-widest">Dư: {formatVND(calculateDailyBalance(day))}</span>
                  </div>
                </div>
                {openDays[index] ? <ChevronUp size={20} className="shrink-0"/> : <ChevronDown size={20} className="shrink-0"/>}
              </button>

              {openDays[index] && (
                <div className="p-3 sm:p-6 space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-top-2 duration-300">
                  
                  {/* THU NHẬP */}
                  <div className="space-y-2.5 sm:space-y-3">
                    <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-4">
                      <ArrowUpCircle size={14} className="text-emerald-500" /> Thu nhập
                    </h3>
                    {day.incomes.map(i => (
                      <div key={i.id} className="flex flex-col p-3 sm:p-4 bg-emerald-50 rounded-[1rem] sm:rounded-[1.25rem] border border-emerald-100 shadow-sm gap-2 sm:gap-3">
                        {/* Dòng 1: Thông tin cốt lõi */}
                        <div className="flex justify-between items-start gap-2">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <span className="px-2 py-1 sm:px-2.5 sm:py-1.5 bg-white text-slate-500 text-[10px] sm:text-[11px] font-black rounded-lg sm:rounded-xl border border-emerald-100 flex items-center gap-1 shadow-sm shrink-0">
                              <Clock size={12}/> {i.time}
                            </span>
                            <div>
                              <p className="font-black text-slate-700 text-xs sm:text-sm">{i.category}</p>
                              <p className="text-[9px] sm:text-[10px] text-emerald-600 font-bold uppercase">{i.source === 'cash' ? 'Tiền mặt' : 'Chuyển khoản'}</p>
                            </div>
                          </div>
                          <span className="text-sm sm:text-xl font-black text-emerald-600 tracking-tight leading-none shrink-0">+{formatVND(i.amount)}</span>
                        </div>
                        {/* Dòng 2: Ghi chú (Kéo dài vô tận) */}
                        {i.note && (
                          <div className="bg-white/60 p-2 sm:p-3 rounded-lg sm:rounded-xl border border-emerald-100/50 mt-1">
                            <p className="text-[11px] sm:text-[13px] text-slate-600 leading-relaxed break-words flex items-start gap-1.5">
                              <Edit3 size={14} className="text-slate-400 shrink-0 mt-0.5" /> {i.note}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* CHI TIÊU */}
                  <div className="space-y-2.5 sm:space-y-3">
                    <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-4 pt-3 sm:pt-4 border-t border-slate-100">
                      <ArrowDownCircle size={14} className="text-red-500" /> Chi tiêu
                    </h3>
                    {day.expenses.map(e => (
                      <div key={e.id} className="flex flex-col p-3 sm:p-4 bg-red-50 rounded-[1rem] sm:rounded-[1.25rem] border border-red-100 shadow-sm gap-2 sm:gap-3">
                        {/* Dòng 1: Thông tin cốt lõi */}
                        <div className="flex justify-between items-start gap-2">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <span className="px-2 py-1 sm:px-2.5 sm:py-1.5 bg-white text-slate-500 text-[10px] sm:text-[11px] font-black rounded-lg sm:rounded-xl border border-red-100 flex items-center gap-1 shadow-sm shrink-0">
                              <Clock size={12}/> {e.time}
                            </span>
                            <div className="text-lg sm:text-2xl shrink-0">{e.icon}</div>
                            <div>
                              <p className="font-black text-slate-700 text-xs sm:text-sm">{e.category}</p>
                              <p className="text-[9px] sm:text-[10px] text-red-500 font-bold uppercase">{e.source === 'cash' ? 'Tiền mặt' : 'Chuyển khoản'}</p>
                            </div>
                          </div>
                          <span className="text-sm sm:text-xl font-black text-red-600 tracking-tight leading-none shrink-0">-{formatVND(e.cost)}</span>
                        </div>
                        {/* Dòng 2: Ghi chú (Kéo dài vô tận) */}
                        {e.note && (
                          <div className="bg-white/60 p-2 sm:p-3 rounded-lg sm:rounded-xl border border-red-100/50 mt-1">
                            <p className="text-[11px] sm:text-[13px] text-slate-600 leading-relaxed break-words flex items-start gap-1.5">
                              <Edit3 size={14} className="text-slate-400 shrink-0 mt-0.5" /> {e.note}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* HEO ĐẤT */}
                  <div className="space-y-2.5 sm:space-y-3 pt-3 sm:pt-4 border-t border-slate-100">
                    <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-4">
                      <PiggyBank size={14} className="text-pink-500" /> Bỏ heo đất
                    </h3>
                    {day.piggySavings.map(p => (
                      <div key={p.id} className="flex flex-col p-3 sm:p-4 bg-pink-50 rounded-[1rem] sm:rounded-[1.25rem] border border-pink-100 border-dashed gap-2 sm:gap-3">
                        <div className="flex justify-between items-start gap-2">
                          <span className="px-2 py-1 sm:px-2.5 py-1.5 bg-white text-pink-400 text-[10px] sm:text-[11px] font-black rounded-lg sm:rounded-xl border border-pink-100 flex items-center gap-1 shadow-sm shrink-0">
                            <Clock size={12}/> {p.time}
                          </span>
                          <span className="text-sm sm:text-lg font-black text-pink-600 shrink-0 leading-none mt-1">+{formatVND(p.amount)}</span>
                        </div>
                        {/* Ghi chú Heo đất */}
                        {p.note && (
                          <p className="text-[11px] sm:text-sm font-bold text-pink-700 break-words mt-1">
                            {p.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}