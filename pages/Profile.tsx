import React, { useState, useEffect } from 'react';
import { Page, Profile as ProfileType } from '../types';
import { api } from '../services/api';

interface ProfileProps {
  onNavigate: (page: Page) => void;
}

const Profile: React.FC<ProfileProps> = ({ onNavigate }) => {
  const [profile, setProfile] = useState<ProfileType | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await api.getUserProfile();
        setProfile(data);
      } catch (error) {
        console.error('Failed to fetch profile', error);
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 border-b border-slate-200 dark:border-border-dark flex items-center">
        <button onClick={() => onNavigate('home')} className="size-10 flex items-center justify-center text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-10">프로필</h2>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        {/* User Info */}
        <div className="flex flex-col items-center py-8">
          <div className="relative mb-4">
            <img className="size-28 rounded-full border-4 border-primary/20 object-cover" src={profile?.avatar_url || "https://picsum.photos/seed/user1/200/200"} alt="Avatar" />
            <div className="absolute bottom-1 right-1 bg-primary p-1.5 rounded-full border-4 border-white dark:border-background-dark">
              <span className="material-symbols-outlined text-white text-[16px] fill-icon">verified</span>
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-2">{profile?.full_name || '사용자'}</h3>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="material-symbols-outlined text-primary text-[16px]">code</span>
            <p className="text-primary text-xs font-bold">GitHub 연동 완료</p>
          </div>
          <button className="w-[calc(100%-48px)] h-12 bg-primary text-background-dark rounded-xl font-bold text-sm shadow-lg shadow-primary/20">
            GitHub 프로필 보기
          </button>
        </div>

        {/* Stats */}
        <div className="flex px-4 gap-3 mb-8">
          {[
            { label: '수강 중인 강의', value: '12' },
            { label: '완료한 프로젝트', value: '8' },
            { label: '보유 포인트', value: `${profile?.points.toLocaleString() || 0}P` }
          ].map((stat, i) => (
            <div key={i} className="flex-1 bg-white dark:bg-card-dark p-4 rounded-2xl border border-slate-200 dark:border-border-dark text-center shadow-sm">
              <p className="text-primary text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-slate-400 text-[10px] font-bold uppercase">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Links */}
        <div className="px-4 space-y-6">
          <section>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2 mb-2">내 학습 관리</h4>
            <div className="bg-white dark:bg-card-dark rounded-2xl border border-slate-200 dark:border-border-dark overflow-hidden">
              <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-border-dark">
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">school</span>
                  </div>
                  <span className="font-bold">내 강의실</span>
                </div>
                <span className="material-symbols-outlined text-slate-400">chevron_right</span>
              </div>
              <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">receipt_long</span>
                  </div>
                  <span className="font-bold">결제 내역</span>
                </div>
                <span className="material-symbols-outlined text-slate-400">chevron_right</span>
              </div>
            </div>
          </section>

          <section>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2 mb-2">설정 및 지원</h4>
            <div className="bg-white dark:bg-card-dark rounded-2xl border border-slate-200 dark:border-border-dark overflow-hidden">
              <div onClick={() => onNavigate('settings')} className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-border-dark">
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">language</span>
                  </div>
                  <span className="font-bold">언어 설정</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-primary">한국어</span>
                  <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">support_agent</span>
                  </div>
                  <span className="font-bold">고객 지원</span>
                </div>
                <span className="material-symbols-outlined text-slate-400">chevron_right</span>
              </div>
            </div>
            <button className="w-full mt-4 h-12 flex items-center gap-4 px-6 text-red-500 font-bold hover:bg-red-500/5 rounded-2xl transition-colors">
              <span className="material-symbols-outlined">logout</span> 로그아웃
            </button>
          </section>
        </div>
      </main>

      {/* Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-slate-200 dark:border-border-dark px-6 py-3 pb-8 z-50">
        <div className="flex items-center justify-between">
          <button onClick={() => onNavigate('home')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-symbols-outlined">home</span>
            <span className="text-[10px] font-bold">홈</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-symbols-outlined">explore</span>
            <span className="text-[10px] font-bold">탐색</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-symbols-outlined">smart_toy</span>
            <span className="text-[10px] font-bold">AI 튜터</span>
          </button>
          <button onClick={() => onNavigate('profile')} className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined fill-icon">person</span>
            <span className="text-[10px] font-bold">프로필</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Profile;
