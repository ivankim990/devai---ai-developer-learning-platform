
import React from 'react';
import { Page } from '../types';

interface PaymentSuccessProps {
  onNavigate: (page: Page) => void;
}

const PaymentSuccess: React.FC<PaymentSuccessProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <nav className="flex items-center justify-between p-4">
        <button onClick={() => onNavigate('home')} className="size-10 flex items-center justify-center hover:bg-black/5 rounded-full">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h2 className="text-lg font-bold tracking-tight">결제 완료</h2>
        <div className="size-10"></div>
      </nav>

      <main className="flex-1 flex flex-col items-center px-6 pt-12 pb-12">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="relative size-24 bg-primary/10 border-2 border-primary rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(250,198,56,0.3)]">
            <span className="material-symbols-outlined text-primary text-5xl font-bold fill-icon">check_circle</span>
          </div>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold leading-tight mb-3">결제가 성공적으로<br/>완료되었습니다!</h1>
          <p className="text-slate-500 font-medium">이제 모든 프리미엄 강의를 이용하실 수 있습니다.</p>
        </div>

        <div className="w-full bg-white dark:bg-card-dark rounded-2xl p-6 border border-slate-200 dark:border-border-dark shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100 dark:border-border-dark">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-primary font-bold mb-1">CURRENT PLAN</span>
              <span className="text-xl font-bold">Pro 멤버십</span>
            </div>
            <div className="size-14 rounded-lg bg-cover bg-center border border-primary/20" style={{ backgroundImage: `url('https://picsum.photos/seed/cyber/100/100')` }}></div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">결제 수단</span>
              <span className="font-bold flex items-center gap-1"><span className="material-symbols-outlined text-sm">credit_card</span> 카드 결제 (•••• 9210)</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">결제 금액</span>
              <span className="font-black">₩29,000 / 월</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">다음 결제일</span>
              <span className="font-bold">2024년 12월 24일</span>
            </div>
          </div>
        </div>

        <div className="w-full mt-6 flex items-center gap-3 py-2">
          <div className="size-2 bg-primary rounded-full animate-pulse"></div>
          <p className="text-[10px] text-slate-500 font-mono">System: Access granted to all AI Agent SDKs...</p>
        </div>

        <div className="w-full mt-auto space-y-3">
          <button onClick={() => onNavigate('home')} className="w-full h-14 bg-primary text-background-dark font-bold rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-primary/30">
            <span className="material-symbols-outlined">terminal</span> 강의 시작하기
          </button>
          <button className="w-full h-14 border border-slate-200 dark:border-border-dark text-slate-700 dark:text-white font-bold rounded-2xl flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">receipt_long</span> 영수증 보기
          </button>
        </div>
      </main>
    </div>
  );
};

export default PaymentSuccess;
