import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BookOpen, Search, Filter, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LessonsPage() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const { data } = await axios.get('/api/lessons');
        setLessons(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLessons();
  }, []);

  const filteredLessons = lessons.filter(l => 
    l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-8">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-stone-900 mb-2">Eco Lessons</h1>
        <p className="text-stone-500">Master environmental science and earn XP.</p>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-[#2E7D32] outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-stone-200 rounded-xl font-bold text-stone-700 hover:bg-stone-50">
          <Filter className="w-5 h-5" /> Filter
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20">Loading lessons...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => (
            <Link 
              key={lesson._id} 
              to={`/lessons/${lesson._id}`}
              className="group bg-white rounded-2xl border border-stone-100 overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="h-40 bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                <BookOpen className="w-16 h-16 text-emerald-600/20" />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full mb-3 inline-block">
                  {lesson.category}
                </span>
                <h3 className="text-xl font-bold text-stone-800 mb-2">{lesson.title}</h3>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-stone-50">
                  <span className="text-sm font-bold text-emerald-600">+{lesson.rewardPoints} XP</span>
                  <div className="flex items-center gap-1 text-stone-400 text-sm font-medium">
                    Start <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
          
          {/* Fallback if no lessons found */}
          {filteredLessons.length === 0 && (
            <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-dashed border-stone-200">
              <p className="text-stone-400">No lessons found matching your search.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
