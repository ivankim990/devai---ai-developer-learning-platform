
import React from 'react';
import { Page } from '../types';

interface MembershipProps {
  onNavigate: (page: Page) => void;
}

const Membership: React.FC<MembershipProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 border-b border-slate-200 dark:border-border-dark flex items-center">
        <button onClick={() => onNavigate('home')} className="size-12 flex items-center justify-center text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-12">멤버십 플랜</h2>
      </header>

      <main className="flex-1 px-4 py-8 overflow-y-auto pb-32">
        <div className="text-center mb-10">
          <h1 className="text-slate-900 dark:text-white text-3xl font-bold mb-2 tracking-tight">최고의 AI 에이전트 마스터가 되세요</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">프로그래머를 위한 프리미엄 AI 튜토리얼</p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Basic */}
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-bold mb-1">Basic</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-black">₩0</span>
              <span className="text-sm font-bold text-slate-400">/월</span>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <span className="material-symbols-outlined text-primary">check_circle</span> 기본 강의 액세스
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <span className="material-symbols-outlined text-primary">check_circle</span> 커뮤니티 Q&A 참여
              </div>
            </div>
            <button className="w-full h-12 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-bold text-sm">
              무료로 시작하기
            </button>
          </div>

          {/* Pro */}
          <div className="bg-white dark:bg-card-dark border-2 border-primary rounded-2xl p-6 shadow-2xl relative">
            <div className="absolute top-0 right-0 bg-primary text-background-dark text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
              Most Popular
            </div>
            <h3 className="text-base font-bold mb-1">Pro</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-black text-primary">₩29,000</span>
              <span className="text-sm font-bold text-slate-400">/월</span>
            </div>
            <div className="space-y-3 mb-6">
              {[
                { icon: 'verified', text: '모든 Agent 강의 무제한 액세스' },
                { icon: 'terminal', text: '코드 실습 클라우드 환경 제공' },
                { icon: 'bolt', text: '우선 순위 1:1 Q&A 지원' },
                { icon: 'new_releases', text: '신규 강의 2주 우선 공개' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="material-symbols-outlined text-primary">{item.icon}</span> {item.text}
                </div>
              ))}
            </div>
            <button 
              onClick={() => onNavigate('payment-register')}
              className="w-full h-12 bg-primary text-background-dark rounded-xl font-bold text-sm shadow-lg shadow-primary/20"
            >
              지금 프로로 업그레이드
            </button>
          </div>

          {/* Lifetime */}
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-bold mb-1">Lifetime</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-black">₩490,000</span>
              <span className="text-sm font-bold text-slate-400">일회성 결제</span>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <span className="material-symbols-outlined text-primary">all_inclusive</span> 전체 교육 과정 영구 소장
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <span className="material-symbols-outlined text-primary">confirmation_number</span> 오프라인 컨퍼런스 할인권
              </div>
            </div>
            <button className="w-full h-12 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-bold text-sm">
              평생 소장하기
            </button>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-12">
          <h3 className="text-lg font-bold mb-4">자주 묻는 질문</h3>
          <div className="space-y-3">
            {[
              '결제 수단은 무엇이 있나요?',
              '구독 해지는 언제든 가능한가요?',
              '기업용 플랜이 따로 있나요?'
            ].map((q, i) => (
              <details key={i} className="group bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl p-4 cursor-pointer">
                <summary className="flex items-center justify-between list-none">
                  <span className="text-sm font-medium">{q}</span>
                  <span className="material-symbols-outlined text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <p className="mt-3 text-xs text-slate-500 leading-relaxed">신용카드, 간편결제 등 다양한 수단을 지원하며 언제든 해지 가능합니다.</p>
              </details>
            ))}
          </div>
        </div>
      </main>

      {/* Sticky Bottom */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl p-4 pb-8 border-t border-slate-200 dark:border-border-dark z-50">
        <button onClick={() => onNavigate('payment-register')} className="w-full h-14 bg-primary text-background-dark rounded-2xl font-bold text-base shadow-xl shadow-primary/30">
          지금 시작하기
        </button>
        <p className="text-[10px] text-center mt-2 text-slate-400">이용 약관 및 개인정보 처리방침에 동의하게 됩니다.</p>
      </div>
    </div>
  );
};

export default Membership;
