
import React from 'react';
import { Page } from '../types';

interface ColumnDetailProps {
  onNavigate: (page: Page) => void;
}

const ColumnDetail: React.FC<ColumnDetailProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 flex items-center border-b border-slate-100 dark:border-border-dark">
        <button onClick={() => onNavigate('home')} className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-10">전문가 인사이트</h2>
      </header>

      <main className="flex-1 overflow-y-auto px-6 py-8">
        <article>
          <div className="flex gap-2 mb-4">
            <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">AI Strategy</span>
          </div>
          <h1 className="text-3xl font-black leading-tight mb-6">LLM 워크플로우 확장: 왜 프로덕션에서 에이전트가 실패하는가.</h1>
          
          <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-100 dark:border-border-dark">
            <img className="size-12 rounded-full border-2 border-primary/20" src="https://picsum.photos/seed/sarah/150/150" alt="Sarah" />
            <div>
              <p className="font-bold text-slate-900 dark:text-white">닥터 사라 첸</p>
              <p className="text-xs text-slate-500">Vexel AI 총괄 • 2024.11.20</p>
            </div>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed">
            <p className="text-lg font-medium text-slate-900 dark:text-white mb-6">
              "데모에서는 환상적이었던 에이전트가 실제 사용자 앞에서는 왜 횡설수설할까요?"
            </p>
            <p>
              많은 팀들이 LangChain이나 LangGraph를 사용하여 에이전트 루프를 구축하지만, 실제 환경에서의 비결정성(Non-determinism)을 제어하는 데 어려움을 겪습니다. 에이전트 아키텍처는 단순히 프롬프트를 이어붙이는 것이 아니라, 견고한 '상태 관리'와 '검증 루프'가 핵심입니다.
            </p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white pt-4">1. 상태 관리의 부재</h3>
            <p>
              단순한 Stateless 에이전트는 복잡한 비즈니스 로직을 처리할 수 없습니다. 히스토리를 요약하고, 컨텍스트를 압축하는 기술이 필요합니다.
            </p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white pt-4">2. 도구 호출의 오남용</h3>
            <p>
              에이전트에게 너무 많은 도구를 제공하는 것은 아이에게 전동 드릴을 맡기는 것과 같습니다. 스키마를 명확히 하고 가이드를 좁혀야 합니다.
            </p>
            <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-2xl my-8 italic">
              "결국 에이전트의 성능은 모델의 지능보다 당신이 설계한 시스템 가드레일의 촘촘함에 달려 있습니다."
            </div>
          </div>
        </article>
      </main>

      <footer className="p-6 bg-white dark:bg-card-dark border-t border-slate-100 dark:border-border-dark">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-bold">이 칼럼이 도움이 되었나요?</h4>
          <div className="flex gap-2">
            <button className="size-10 flex items-center justify-center rounded-full border border-slate-200 dark:border-border-dark hover:bg-primary/10 hover:border-primary text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">thumb_up</span>
            </button>
            <button className="size-10 flex items-center justify-center rounded-full border border-slate-200 dark:border-border-dark hover:bg-primary/10 hover:border-primary text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">share</span>
            </button>
          </div>
        </div>
        <button 
          onClick={() => onNavigate('home')}
          className="w-full py-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-bold rounded-xl active:scale-95 transition-transform"
        >
          목록으로 돌아가기
        </button>
      </footer>
    </div>
  );
};

export default ColumnDetail;
