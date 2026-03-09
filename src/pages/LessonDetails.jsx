import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft, BookOpen, PlayCircle, CheckCircle } from 'lucide-react';

export default function LessonDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const { data } = await axios.get(`/api/lessons/${id}`);
        setLesson(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLesson();
  }, [id]);

  if (loading) return <div className="p-20 text-center">Loading lesson content...</div>;
  if (!lesson) return <div className="p-20 text-center">Lesson not found.</div>;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <button 
        onClick={() => navigate('/lessons')}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-800 mb-8 font-medium transition-colors"
      >
        <ChevronLeft className="w-5 h-5" /> Back to Lessons
      </button>

      <article className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="h-64 bg-emerald-600 p-12 flex flex-col justify-end text-white">
          <span className="text-emerald-200 font-bold uppercase tracking-wider text-xs mb-2">{lesson.category}</span>
          <h1 className="text-4xl font-black">{lesson.title}</h1>
        </div>

        <div className="p-12">
          <div className="prose prose-emerald max-w-none text-stone-700 leading-relaxed mb-12">
            {lesson.content.split('\n').map((para, i) => (
              <p key={i} className="mb-4">{para}</p>
            ))}
          </div>

          <div className="bg-emerald-50 rounded-2xl p-8 border border-emerald-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-emerald-900 mb-2">Ready to test your knowledge?</h3>
              <p className="text-emerald-700 text-sm">Complete the quiz to earn {lesson.quiz.rewardXP} XP and master this topic.</p>
            </div>
            <button 
              onClick={() => navigate(`/quiz/${id}`)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2 whitespace-nowrap"
            >
              <PlayCircle className="w-5 h-5" /> Start Quiz
            </button>
          </div>
        </div>
      </article>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-stone-100 flex items-center gap-4">
          <div className="p-3 bg-emerald-100 rounded-xl">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-stone-400 font-bold uppercase">Reward</p>
            <p className="font-bold text-stone-800">+{lesson.rewardPoints} XP</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-xl">
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-stone-400 font-bold uppercase">Quiz</p>
            <p className="font-bold text-stone-800">{lesson.quiz.questions.length} Questions</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-100 flex items-center gap-4">
          <div className="p-3 bg-purple-100 rounded-xl">
            <PlayCircle className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-xs text-stone-400 font-bold uppercase">Difficulty</p>
            <p className="font-bold text-stone-800">Beginner</p>
          </div>
        </div>
      </div>
    </div>
  );
}
