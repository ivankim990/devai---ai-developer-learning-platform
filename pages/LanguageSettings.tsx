
import React, { useState } from 'react';
import { Page } from '../types';

interface LanguageSettingsProps {
  onNavigate: (page: Page) => void;
}

const LanguageSettings: React.FC<LanguageSettingsProps> = ({ onNavigate }) => {
  const [selected, setSelected] = useState('ko');

  const langs = [
    { id: 'ko', name: '한국어 (Korean)', sub: '기본 언어', flag: 'https://picsum.photos/seed/korea/100/100' },
    { id: 'en', name: 'English (English)', sub: 'Default Language', flag: 'https://picsum.photos/seed/usa/100/100' },
    { id: 'cn', name: '简体中文 (Simplified Chinese)', sub: '默认语言', flag: 'https://picsum.photos/seed/china/100/100' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 border-b border-slate-200 dark:border-border-dark flex items-center">
        <button onClick={() => onNavigate('profile')} className="size-12 flex items-center justify-center text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-12">언어 설정</h2>
      </header>

      <main className="flex-1 px-4 py-8 overflow-y-auto">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 mb-4">기본 설정</h3>
        <div className="flex flex-col gap-3">
          {langs.map((lang) => (
            <label 
              key={lang.id} 
              className={`flex items-center gap-4 rounded-2xl border p-4 cursor-pointer transition-all ${selected === lang.id ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark'}`}
            >
              <div className="flex grow items-center gap-4">
                <img src={lang.flag} className="size-10 rounded-full object-cover border border-slate-100" alt={lang.name} />
                <div className="flex flex-col">
                  <p className="font-bold">{lang.name}</p>
                  <p className="text-slate-500 text-xs">{lang.sub}</p>
                </div>
              </div>
              <input 
                type="radio" 
                name="lang" 
                checked={selected === lang.id} 
                onChange={() => setSelected(lang.id)} 
                className="size-6 text-primary focus:ring-primary border-slate-300"
              />
            </label>
          ))}
        </div>

        <div className="mt-8 p-4 bg-primary/10 rounded-2xl border border-primary/20 flex gap-3">
          <span className="material-symbols-outlined text-primary">info</span>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
            AI 에이전트 튜토리얼의 모든 기술 용어는 선택하신 언어에 맞춰 최적화되어 제공됩니다.
          </p>
        </div>
      </main>

      <footer className="mt-auto p-4 pb-12">
        <button 
          onClick={() => onNavigate('profile')}
          className="w-full h-14 bg-primary text-background-dark rounded-2xl font-bold text-base shadow-xl shadow-primary/30"
        >
          변경사항 저장
        </button>
      </footer>
    </div>
  );
};

export default LanguageSettings;
