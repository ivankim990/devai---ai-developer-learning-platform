import React, { useState, useEffect } from 'react';
import { Page, Course, Lesson } from '../types';
import { api } from '../services/api';

interface CourseDetailsProps {
  onNavigate: (page: Page) => void;
  courseId: string | null;
}

const CourseDetails: React.FC<CourseDetailsProps> = ({ onNavigate, courseId }) => {
  const [openSection, setOpenSection] = useState<number | null>(0);
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!courseId) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const [courseData, lessonsData] = await Promise.all([
          api.getCourseDetails(courseId),
          api.getCourseLessons(courseId)
        ]);
        setCourse(courseData);
        setLessons(lessonsData);
      } catch (error) {
        console.error('Failed to fetch course details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [courseId]);

  if (loading || !course) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-background-light dark:bg-background-dark">
        <p className="text-slate-500">{loading ? '강의 정보를 불러오는 중...' : '강의 정보를 찾을 수 없습니다.'}</p>
        <button onClick={() => onNavigate('home')} className="mt-4 text-primary font-bold">홈으로 돌아가기</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4 justify-between">
          <button onClick={() => onNavigate('home')} className="flex size-10 items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-white/10">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h2 className="text-lg font-bold tracking-tight flex-1 text-center font-display">강의 상세</h2>
          <button className="flex size-10 items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-white/10">
            <span className="material-symbols-outlined text-2xl">share</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-32">
        {/* Banner */}
        <div className="px-4">
          <div className="relative overflow-hidden rounded-2xl aspect-[16/10] flex flex-col justify-end p-6 border border-white/5 shadow-2xl"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%), url('${course.thumbnail || `https://picsum.photos/seed/${course.seed || 'graph'}/800/500`}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}>
            <div className="z-10">
              <div className="flex gap-2 mb-2">
                <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded border border-primary/30 uppercase tracking-widest">{course.level}</span>
                <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-0.5 rounded border border-green-500/30 tracking-widest">4.9/5.0</span>
              </div>
              <h1 className="text-white text-3xl font-bold leading-tight tracking-tight font-display mb-1">{course.title}</h1>
              <p className="text-slate-400 text-sm font-medium">{course.duration} • {lessons.length}개 강의 • 수료증 제공</p>
            </div>
          </div>
        </div>

        {/* Instructor */}
        <div className="p-4 mt-2">
          <div className="flex gap-4 items-center bg-white dark:bg-card-dark p-4 rounded-2xl border border-slate-200 dark:border-border-dark shadow-sm">
            <img className="h-16 w-16 rounded-xl border-2 border-primary/30 object-cover" src="https://picsum.photos/seed/instructor/150/150" alt={course.instructor} />
            <div className="flex flex-col">
              <p className="text-slate-900 dark:text-white text-lg font-bold tracking-tight">{course.instructor}</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">수석 AI 엔지니어</p>
              <div className="flex items-center gap-1 mt-1">
                <span className="material-symbols-outlined text-sm text-orange-500 fill-icon">verified</span>
                <span className="text-xs text-orange-500 font-bold uppercase tracking-tighter">인증된 강사</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stack */}
        <div className="px-4 mt-4">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-[0.2em] mb-3">환경 스택</h3>
          <div className="flex gap-2 flex-wrap">
            {[
              { icon: 'terminal', text: 'Python 3.11', color: 'text-primary' },
              { icon: 'hub', text: 'LangChain', color: 'text-green-400' },
              { icon: 'model_training', text: 'OpenAI SDK', color: 'text-orange-400' }
            ].map((item, idx) => (
              <div key={idx} className="flex h-10 items-center gap-x-2 rounded-lg bg-white dark:bg-card-dark px-3 border border-slate-200 dark:border-border-dark">
                <span className={`material-symbols-outlined ${item.color} text-[20px]`}>{item.icon}</span>
                <p className="text-slate-700 dark:text-slate-200 text-xs font-bold">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Curriculum */}
        <div className="mt-8 px-4">
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-[0.2em]">강의 커리큘럼</h3>
            <p className="text-[10px] text-primary font-bold uppercase tracking-wider">총 {course.duration}</p>
          </div>
          <div className="space-y-3">
            {lessons.length > 0 ? (
              // Group lessons by section_title if available, otherwise just list them
              // For simplicity in this demo, we'll just map lessons directly as a flat list
              lessons.map((lesson, idx) => (
                <div key={lesson.id} className={`bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl overflow-hidden ${lesson.is_locked ? 'opacity-50' : ''}`}>
                  <div
                    onClick={() => !lesson.is_locked && setOpenSection(openSection === idx ? null : idx)}
                    className="flex items-center justify-between p-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-green-500 font-mono font-bold text-xs">[{idx + 1}]</span>
                      <p className="text-slate-900 dark:text-white font-bold">{lesson.title}</p>
                    </div>
                    <span className="material-symbols-outlined text-slate-400">
                      {lesson.is_locked ? 'lock' : (openSection === idx ? 'expand_less' : 'expand_more')}
                    </span>
                  </div>
                  {openSection === idx && (
                    <div className="px-4 pb-4 space-y-3 border-t border-slate-100 dark:border-border-dark pt-3">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-[18px] text-slate-500">play_circle</span>
                          <span className="text-slate-700 dark:text-slate-300">강의 재생</span>
                        </div>
                        <span className="text-xs font-mono text-slate-500">{lesson.duration || '10:00'}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-center text-slate-500 text-sm">
                등록된 강의가 없습니다.
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-slate-200 dark:border-border-dark p-5 pb-8 z-[60]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">평생 소장</p>
            <p className="text-slate-900 dark:text-white text-2xl font-bold font-display">₩65,000</p>
          </div>
          <button
            onClick={() => onNavigate('membership')}
            className="bg-primary hover:bg-primary/90 text-background-dark font-bold py-3 px-8 rounded-xl transition-all shadow-xl shadow-primary/20 active:scale-95 flex-1 text-sm"
          >
            지금 강의 신청하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
