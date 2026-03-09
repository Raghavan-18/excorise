import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import axios from 'axios';
import { Trophy, Award, BookOpen, Target, LogOut, User as UserIcon, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get('/api/auth/me');
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="p-8">Loading Dashboard...</div>;

  const currentStats = stats || user;

  return (
    <div className="flex min-h-screen bg-stone-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-stone-200 p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-10">
          <div className="p-2 bg-[#2E7D32] rounded-lg">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-[#2E7D32]">EcoRise</span>
        </div>

        <nav className="flex-1 space-y-2">
          <Link to="/" className="flex items-center gap-3 p-3 bg-[#2E7D32]/10 text-[#2E7D32] rounded-xl font-medium">
            <BookOpen className="w-5 h-5" /> Dashboard
          </Link>
          <Link to="/lessons" className="flex items-center gap-3 p-3 text-stone-600 hover:bg-stone-100 rounded-xl transition-colors">
            <BookOpen className="w-5 h-5" /> Lessons
          </Link>
          <Link to="/challenges" className="flex items-center gap-3 p-3 text-stone-600 hover:bg-stone-100 rounded-xl transition-colors">
            <Target className="w-5 h-5" /> Challenges
          </Link>
          <Link to="/leaderboard" className="flex items-center gap-3 p-3 text-stone-600 hover:bg-stone-100 rounded-xl transition-colors">
            <Trophy className="w-5 h-5" /> Leaderboard
          </Link>
          {user.role === 'teacher' && (
            <Link to="/teacher" className="flex items-center gap-3 p-3 text-stone-600 hover:bg-stone-100 rounded-xl transition-colors">
              <UserIcon className="w-5 h-5" /> Teacher Panel
            </Link>
          )}
        </nav>

        <button onClick={logout} className="flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors mt-auto">
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-stone-800">Welcome back, {user.name}!</h2>
            <p className="text-stone-500">Your environmental journey continues.</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-2 pr-4 rounded-full shadow-sm border border-stone-100">
            <div className="w-10 h-10 bg-[#2E7D32] rounded-full flex items-center justify-center text-white font-bold">
              {user.name[0]}
            </div>
            <div>
              <p className="text-sm font-bold">{user.name}</p>
              <p className="text-xs text-stone-500 capitalize">{user.role}</p>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <Trophy className="w-6 h-6 text-emerald-600" />
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">Level {currentStats.level}</span>
            </div>
            <h3 className="text-stone-500 text-sm font-medium">Eco Points</h3>
            <p className="text-3xl font-bold text-stone-800">{currentStats.ecoPoints}</p>
            <div className="mt-4 w-full bg-stone-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full transition-all duration-500" 
                style={{ width: `${Math.min((currentStats.xp % 200) / 2, 100)}%` }}
              ></div>
            </div>
            <p className="text-xs text-stone-400 mt-2">Next level in {200 - (currentStats.xp % 200)} XP</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
            <div className="p-3 bg-blue-100 rounded-xl w-fit mb-4">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-stone-500 text-sm font-medium">Lessons Completed</h3>
            <p className="text-3xl font-bold text-stone-800">{currentStats.completedLessons?.length || 0}</p>
            <Link to="/lessons" className="text-xs text-blue-600 font-bold mt-4 flex items-center gap-1 hover:underline">
              Continue Learning <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
            <div className="p-3 bg-purple-100 rounded-xl w-fit mb-4">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-stone-500 text-sm font-medium">Badges Earned</h3>
            <p className="text-3xl font-bold text-stone-800">{currentStats.badges?.length || 0}</p>
            <div className="flex gap-2 mt-4">
              {currentStats.badges?.map((badge, i) => (
                <div key={i} title={badge} className="w-8 h-8 bg-purple-50 rounded-full flex items-center justify-center border border-purple-100">
                  <Award className="w-4 h-4 text-purple-600" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity / Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section>
            <h3 className="text-xl font-bold text-stone-800 mb-4">Recommended Lessons</h3>
            <div className="space-y-4">
              {[
                { title: 'Climate Change 101', category: 'Environment', xp: 50 },
                { title: 'Water Conservation', category: 'Sustainability', xp: 40 },
              ].map((lesson, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-stone-100 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-stone-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-stone-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-800">{lesson.title}</h4>
                      <p className="text-xs text-stone-500">{lesson.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-600 font-bold">+{lesson.xp} XP</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-stone-800 mb-4">Active Challenges</h3>
            <div className="bg-[#2E7D32] p-6 rounded-2xl text-white relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-2">Plant a Tree</h4>
                <p className="text-emerald-100 text-sm mb-4">Contribute to the green cover and earn massive XP.</p>
                <Link to="/challenges" className="bg-white text-[#2E7D32] px-4 py-2 rounded-lg font-bold text-sm inline-block shadow-lg">
                  Submit Proof
                </Link>
              </div>
              <Target className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
