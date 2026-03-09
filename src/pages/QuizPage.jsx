import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft, CheckCircle, XCircle, Award } from 'lucide-react';

export default function QuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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

  const handleOptionSelect = (index) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === lesson.quiz.questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < lesson.quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      submitQuiz();
    }
  };

  const submitQuiz = async () => {
    setSubmitting(true);
    try {
      await axios.post('/api/lessons/quiz/submit', {
        lessonId: id,
        score,
        totalQuestions: lesson.quiz.questions.length
      });
      setShowResult(true);
    } catch (err) {
      console.error(err);
      alert('Failed to submit quiz results');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-20 text-center">Loading quiz...</div>;
  if (!lesson) return <div className="p-20 text-center">Quiz not found.</div>;

  const questions = lesson.quiz.questions;
  const progress = ((currentQuestion + 1) / questions.length) * 100;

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
        
        {passed ? (
          <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 mb-8">
            <p className="text-emerald-800 font-bold">You've earned {lesson.quiz.rewardXP} XP!</p>
          </div>
        ) : (
          <p className="text-stone-600 mb-8">You need at least 70% to pass. Review the lesson and try again!</p>
        )}

        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => navigate(`/lessons/${id}`)}
            className="px-8 py-3 bg-white border border-stone-200 rounded-xl font-bold text-stone-700 hover:bg-stone-50"
          >
            Back to Lesson
          </button>
          <button 
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-[#2E7D32] text-white rounded-xl font-bold shadow-lg shadow-[#2E7D32]/20 hover:bg-[#1B5E20]"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-xl font-bold text-stone-800">{lesson.title} Quiz</h2>
          <p className="text-sm text-stone-500">Question {currentQuestion + 1} of {questions.length}</p>
        </div>
        <div className="w-32 bg-stone-100 h-2 rounded-full overflow-hidden">
          <div className="bg-emerald-500 h-full transition-all" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-10 shadow-sm border border-stone-100 mb-8">
        <h3 className="text-2xl font-bold text-stone-900 mb-8">{questions[currentQuestion].question}</h3>
        
        <div className="space-y-4">
          {questions[currentQuestion].options.map((option, index) => {
            let bgColor = 'bg-white border-stone-200 hover:border-emerald-500';
            if (selectedOption !== null) {
              if (index === questions[currentQuestion].correctAnswer) bgColor = 'bg-emerald-50 border-emerald-500 text-emerald-700';
              else if (index === selectedOption) bgColor = 'bg-red-50 border-red-500 text-red-700';
              else bgColor = 'bg-stone-50 border-stone-100 opacity-50';
            }

            return (
              <button
                key={index}
                disabled={selectedOption !== null}
                onClick={() => handleOptionSelect(index)}
                className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-medium flex justify-between items-center ${bgColor}`}
              >
                {option}
                {selectedOption !== null && index === questions[currentQuestion].correctAnswer && <CheckCircle className="w-5 h-5" />}
                {selectedOption !== null && index === selectedOption && index !== questions[currentQuestion].correctAnswer && <XCircle className="w-5 h-5" />}
              </button>
            );
          })}
        </div>
      </div>

      <button
        disabled={selectedOption === null || submitting}
        onClick={handleNext}
        className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-all ${
          selectedOption === null ? 'bg-stone-300 cursor-not-allowed' : 'bg-[#2E7D32] hover:bg-[#1B5E20] shadow-[#2E7D32]/20'
        }`}
      >
        {submitting ? 'Submitting...' : currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
      </button>
    </div>
  );
}
