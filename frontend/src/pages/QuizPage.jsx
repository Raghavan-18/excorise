import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Award, XCircle, CheckCircle, PlayCircle } from 'lucide-react';
import { MOCK_LESSONS } from '../data/mockData.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function QuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, updateUserStats } = useAuth();
  const lesson = MOCK_LESSONS.find(l => l.id === id);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  if (!lesson) return <div className="p-20 text-center">Quiz not found.</div>;

  const questions = lesson.quiz.questions;

  const handleOptionSelect = (index) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      const passed = score / questions.length >= 0.7;
      if (passed) {
        updateUserStats({
          xp: user.xp + lesson.quiz.rewardXP + lesson.rewardPoints,
          ecoPoints: user.ecoPoints + lesson.quiz.rewardXP,
          completedLessons: [...(user.completedLessons || []), id]
        });
      }
      setShowResult(true);
    }
  };

  if (showResult) {
    const passed = score / questions.length >= 0.7;
    return (
      <div className="max-w-2xl mx-auto p-8 text-center">
        <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${passed ? 'bg-emerald-100' : 'bg-red-100'}`}>
          {passed ? <Award className="w-12 h-12 text-emerald-600" /> : <XCircle className="w-12 h-12 text-red-600" />}
        </div>
        <h2 className="text-3xl font-black text-stone-900 mb-2">
          {passed ? 'Congratulations!' : 'Keep Learning!'}
        </h2>
        <p className="text-stone-500 mb-8">
          You scored {score} out of {questions.length}
        </p>
        <div className="flex gap-4 justify-center">
          <button onClick={() => navigate('/')} className="px-8 py-3 bg-[#2E7D32] text-white rounded-xl font-bold">Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8">
      <div className="bg-white rounded-3xl p-10 shadow-sm border border-stone-100 mb-8">
        <h3 className="text-2xl font-bold text-stone-900 mb-8">{questions[currentQuestion].question}</h3>
        <div className="space-y-4">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionSelect(index)}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-medium ${
                selectedOption === index ? 'border-emerald-500 bg-emerald-50' : 'border-stone-200'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <button
        disabled={selectedOption === null}
        onClick={handleNext}
        className="w-full py-4 rounded-2xl font-bold text-white bg-[#2E7D32] disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
