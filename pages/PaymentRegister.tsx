
import React from 'react';
import { Page } from '../types';

interface PaymentRegisterProps {
  onNavigate: (page: Page) => void;
}

const PaymentRegister: React.FC<PaymentRegisterProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 border-b border-slate-200 dark:border-border-dark flex items-center">
        <button onClick={() => onNavigate('membership')} className="size-12 flex items-center justify-center text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-12">결제 수단 등록</h2>
      </header>

      <main className="flex-1 overflow-y-auto pb-32">
        <div className="px-4 py-4">
          <div className="flex h-12 items-center justify-center rounded-xl bg-slate-200 dark:bg-slate-800 p-1">
            <button className="flex-1 h-full rounded-lg bg-white dark:bg-background-dark text-primary font-bold shadow-sm">신용/체크카드</button>
            <button className="flex-1 h-full rounded-lg text-slate-500 font-bold">간편 결제</button>
          </div>
        </div>

        {/* Card Visual */}
        <div className="px-4 py-2">
          <div className="relative h-52 rounded-2xl p-6 overflow-hidden bg-gradient-to-br from-indigo-500 to-slate-900 text-white shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <div className="flex flex-col h-full justify-between relative z-10">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold tracking-[0.2em] opacity-80 uppercase">PREMIUM AI AGENT</span>
                <span className="material-symbols-outlined opacity-60">contactless</span>
              </div>
              <div className="text-2xl tracking-[0.2em] font-medium my-4">•••• •••• •••• ••••</div>
              <div className="flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[10px] opacity-60 uppercase mb-1">Card Holder</span>
                  <span className="text-sm font-bold">NAME ON CARD</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] opacity-60 uppercase mb-1">Expires</span>
                  <span className="text-sm font-bold">MM / YY</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="px-4 mt-6 space-y-4">
          <div>
            <label className="block text-sm font-bold mb-2 px-1">카드 번호</label>
            <div className="relative">
              <input 
                className="w-full h-14 bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl px-4 text-lg font-mono focus:ring-2 focus:ring-primary/50" 
                placeholder="0000 0000 0000 0000"
              />
              <span className="absolute right-4 top-4 material-symbols-outlined text-slate-400">credit_card</span>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-bold mb-2 px-1">유효 기간</label>
              <input 
                className="w-full h-14 bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl px-4 focus:ring-2 focus:ring-primary/50" 
                placeholder="MM / YY"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-bold mb-2 px-1">CVC</label>
              <div className="relative">
                <input 
                  type="password"
                  className="w-full h-14 bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl px-4 focus:ring-2 focus:ring-primary/50" 
                  placeholder="3자리 숫자"
                />
                <span className="absolute right-4 top-4 material-symbols-outlined text-slate-400">lock</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-500 py-2">
            <span className="material-symbols-outlined text-sm">shield_lock</span>
            <p className="text-[10px] font-medium">결제 정보는 256비트 SSL로 암호화되어 안전하게 보관됩니다.</p>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 pb-10 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md">
        <button 
          onClick={() => onNavigate('payment-success')}
          className="w-full h-14 bg-primary text-background-dark rounded-2xl font-bold text-base shadow-xl shadow-primary/30"
        >
          등록하기
        </button>
      </footer>
    </div>
  );
};

export default PaymentRegister;
