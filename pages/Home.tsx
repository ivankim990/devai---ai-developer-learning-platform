
import React, { useState, useEffect } from 'react';
import { Page, Course, Column } from '../types';
import { api } from '../services/api';

interface HomeProps {
  onNavigate: (page: Page) => void;
  onCourseSelect: (courseId: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onCourseSelect }) => {
  const [activeTag, setActiveTag] = useState('LangChain');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [featuredCourse, setFeaturedCourse] = useState<Course | null>(null);
  const [columns, setColumns] = useState<Column[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [coursesData, columnsData, featuredData] = await Promise.all([
          api.getCourses(),
          api.getColumns(),
          api.getFeaturedCourse()
        ]);
        setCourses(coursesData);
        setColumns(columnsData);
        setFeaturedCourse(featuredData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let result = courses.filter(course => !course.tags || course.tags.includes(activeTag));
    if (searchQuery) {
      result = result.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredCourses(result);
  }, [activeTag, searchQuery, courses]);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      if (filteredCourses.length === 0) {
        alert(`'${searchQuery}'에 대한 검색 결과가 없습니다.`);
      }
    }, 500);
  };

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-border-dark">
        <div className="flex items-center p-4 justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 shrink-0 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
              <span className="material-symbols-outlined text-primary font-bold">terminal</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight font-display text-slate-900 dark:text-white">DevAI<span className="text-primary">.</span></h1>
          </div>
          <div className="flex gap-2 items-center">
            <button className="flex size-10 items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-[22px]">language</span>
            </button>
            <button className="flex size-10 items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-[22px]">notifications</span>
            </button>
            <button onClick={() => onNavigate('profile')} className="size-10 rounded-full border-2 border-primary/50 overflow-hidden ml-1">
              <img className="w-full h-full object-cover" src="https://picsum.photos/seed/user1/100/100" alt="Profile" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Search with Improved Button and State */}
        <div className="px-4 py-4 flex gap-2">
          <label className="relative flex items-center flex-1">
            <div className="absolute left-4 text-slate-400">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full h-12 pl-12 pr-4 bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none text-base placeholder:text-slate-500"
              placeholder="관심 있는 AI 주제 검색..."
            />
          </label>
          <button
            onClick={handleSearch}
            disabled={isSearching}
            className={`h-12 px-6 bg-primary text-background-dark font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-all shrink-0 flex items-center justify-center ${isSearching ? 'opacity-70 grayscale' : ''}`}
          >
            {isSearching ? (
              <span className="material-symbols-outlined animate-spin">sync</span>
            ) : (
              '검색'
            )}
          </button>
        </div>

        {/* Featured Course */}
        <section>
          <div className="flex items-center justify-between px-4 pb-3">
            <h2 className="text-lg font-bold">오늘의 추천 강의</h2>
            <span className="text-[10px] font-bold text-primary px-2 py-1 bg-primary/10 rounded uppercase tracking-wider">에디터 초이스</span>
          </div>
          <div className="px-4">
            {featuredCourse ? (
              <div onClick={() => onCourseSelect(featuredCourse.id)} className="cursor-pointer relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800 shadow-2xl group">
                <div className="aspect-video w-full bg-slate-800 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${featuredCourse.thumbnail || `https://picsum.photos/seed/${featuredCourse.seed}/800/450`}')` }}
                  ></div>
                </div>
                <div className="relative z-20 p-5 -mt-12">
                  <div className="flex gap-2 mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase tracking-widest">{featuredCourse.level}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-green-500/20 text-green-400 border border-green-500/30 uppercase tracking-widest">신규</span>
                  </div>
                  <h3 className="text-2xl font-bold leading-tight mb-2 text-white">{featuredCourse.title}</h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">{featuredCourse.description || '이 강의를 통해 AI 개발의 새로운 지평을 열어보세요.'}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-slate-500 text-xs">
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> {featuredCourse.duration}</span>
                    </div>
                    <button className="bg-primary hover:bg-primary/90 text-background-dark px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2">
                      학습 시작
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-center text-slate-500">
                {loading ? '로딩 중...' : '추천 강의를 불러올 수 없습니다.'}
              </div>
            )}
          </div>
        </section>

        {/* Tech Tags with State - 필터링 반응 강화 */}
        <section className="mt-8">
          <h2 className="px-4 text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">기술 태그</h2>
          <div className="flex gap-3 px-4 overflow-x-auto no-scrollbar">
            {['LangChain', 'LLM Ops', 'AutoGPT', 'Vector DB', 'RAG'].map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setActiveTag(tag);
                  setIsSearching(true);
                  setTimeout(() => setIsSearching(false), 300); // 탭 전환 시에도 가벼운 로딩 피드백
                }}
                className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg px-4 border transition-all ${activeTag === tag ? 'bg-primary text-background-dark border-primary shadow-lg shadow-primary/30 scale-105' : 'bg-white dark:bg-card-dark text-slate-700 dark:text-slate-300 border-slate-200 dark:border-border-dark hover:border-primary/50'}`}
              >
                <span className="text-sm font-semibold">{tag}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Dynamic Courses Section */}
        <section className="mt-10">
          <div className="flex items-center justify-between px-4 mb-4">
            <h2 className="text-lg font-bold">{activeTag} 강의 {filteredCourses.length}개</h2>
            <button className="text-primary text-sm font-semibold">전체보기</button>
          </div>
          <div className={`px-4 flex flex-col gap-4 transition-opacity duration-300 ${isSearching ? 'opacity-50' : 'opacity-100'}`}>
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course, idx) => (
                <div key={idx} onClick={() => onCourseSelect(course.id)} className="cursor-pointer flex items-center gap-4 bg-white dark:bg-card-dark p-3 rounded-xl border border-slate-200 dark:border-border-dark hover:border-primary transition-all active:scale-[0.98]">
                  <div className="size-20 bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden shrink-0">
                    <img className="w-full h-full object-cover" src={course.thumbnail || `https://picsum.photos/seed/${course.seed}/200/200`} alt={course.title} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-primary uppercase mb-1">{course.category}</p>
                    <h4 className="text-base font-bold truncate text-slate-900 dark:text-white">{course.title}</h4>
                    <div className="flex items-center gap-2 mt-1 text-slate-500 text-xs font-medium">
                      <span>{course.level}</span>
                      <span>•</span>
                      <span>{course.duration}</span>
                    </div>
                  </div>
                  <button className="text-slate-400">
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              ))
            ) : (
              <div className="py-10 text-center text-slate-400">
                <span className="material-symbols-outlined text-4xl mb-2 opacity-20">search_off</span>
                <p className="text-sm">조건에 맞는 강의가 없습니다.</p>
              </div>
            )}
          </div>
        </section>

        {/* Expert Columns - 카드 전체 클릭 가능하도록 수정 */}
        <section className="mt-10 mb-10">
          <h2 className="px-4 text-lg font-bold mb-4">전문가 칼럼</h2>
          <div className="flex gap-4 px-4 overflow-x-auto no-scrollbar pb-4">
            {columns.map((col, idx) => (
              <div
                key={idx}
                onClick={() => onNavigate('column-detail')}
                className="w-64 shrink-0 bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-200 dark:border-border-dark hover:border-primary transition-all cursor-pointer active:scale-95 group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img className="size-10 rounded-full bg-slate-700" src={col.avatar_url || `https://picsum.photos/seed/${col.seed}/100/100`} alt={col.author} />
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{col.author}</p>
                    <p className="text-[10px] text-slate-500 font-medium">{col.role}</p>
                  </div>
                </div>
                <p className="text-sm font-semibold leading-relaxed mb-3 line-clamp-2 text-slate-700 dark:text-slate-300">{col.title}</p>
                <div className="text-xs font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  칼럼 읽기 <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-slate-200 dark:border-border-dark px-6 py-3 pb-8 z-50">
        <div className="flex items-center justify-between">
          <button onClick={() => onNavigate('home')} className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined fill-icon">home</span>
            <span className="text-[10px] font-bold">홈</span>
          </button>
          <button onClick={() => onNavigate('details')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-symbols-outlined">import_contacts</span>
            <span className="text-[10px] font-medium">라이브러리</span>
          </button>
          <button onClick={() => onNavigate('membership')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-symbols-outlined">rocket_launch</span>
            <span className="text-[10px] font-medium">연구소</span>
          </button>
          <button onClick={() => onNavigate('profile')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-symbols-outlined">person</span>
            <span className="text-[10px] font-medium">프로필</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Home;
