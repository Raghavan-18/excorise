import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Check, X, MessageSquare, ExternalLink, Clock } from 'lucide-react';

export default function SubmissionApproval() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewing, setReviewing] = useState(null);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const { data } = await axios.get('/api/challenges/submissions');
      setSubmissions(data.filter(s => s.status === 'pending'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async (status) => {
    try {
      await axios.put('/api/challenges/review', {
        submissionId: reviewing._id,
        status,
        feedback
      });
      setReviewing(null);
      setFeedback('');
      fetchSubmissions();
    } catch (err) {
      console.error(err);
      alert('Failed to submit review');
    }
  };

  if (loading) return <div className="p-20 text-center">Loading submissions...</div>;

  return (
    <div className="max-w-5xl mx-auto p-8">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-stone-900 mb-2">Approve Submissions</h1>
        <p className="text-stone-500">Review student proof and award XP.</p>
      </header>

      {submissions.length === 0 ? (
        <div className="bg-white p-20 rounded-3xl border border-dashed border-stone-200 text-center">
          <Check className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-stone-800">All caught up!</h3>
          <p className="text-stone-500">No pending submissions to review.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {submissions.map((sub) => (
            <div key={sub._id} className="bg-white rounded-2xl border border-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <img 
                src={sub.proofImageUrl} 
                alt="Proof" 
                className="w-full h-48 object-cover bg-stone-100"
                referrerPolicy="no-referrer"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-stone-900">{sub.challenge.title}</h3>
                    <p className="text-xs text-stone-500">Submitted by <span className="font-bold">{sub.student.name}</span></p>
                  </div>
                  <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" /> PENDING
                  </span>
                </div>
                
                <div className="flex gap-2 mt-6">
                  <button 
                    onClick={() => setReviewing(sub)}
                    className="flex-1 py-2 bg-[#2E7D32] text-white font-bold rounded-lg text-sm hover:bg-[#1B5E20] transition-colors"
                  >
                    Review
                  </button>
                  <a 
                    href={sub.proofImageUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 bg-stone-100 text-stone-600 rounded-lg hover:bg-stone-200 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Review Modal */}
      {reviewing && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl">
            <h3 className="text-2xl font-bold text-stone-900 mb-2">Review Submission</h3>
            <p className="text-stone-500 text-sm mb-6">Reviewing proof for <span className="font-bold text-stone-800">{reviewing.challenge.title}</span> by {reviewing.student.name}.</p>
            
            <img 
              src={reviewing.proofImageUrl} 
              alt="Proof" 
              className="w-full h-64 object-contain bg-stone-900 rounded-2xl mb-6"
              referrerPolicy="no-referrer"
            />

            <div className="mb-6">
              <label className="block text-sm font-medium text-stone-700 mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> Feedback (Optional)
              </label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-[#2E7D32] outline-none h-24 resize-none"
                placeholder="Great job! Keep it up."
              />
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={() => setReviewing(null)}
                className="px-6 py-3 bg-stone-100 text-stone-600 font-bold rounded-xl hover:bg-stone-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleReview('rejected')}
                className="flex-1 py-3 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" /> Reject
              </button>
              <button 
                onClick={() => handleReview('approved')}
                className="flex-1 py-3 bg-[#2E7D32] text-white font-bold rounded-xl shadow-lg shadow-[#2E7D32]/20 hover:bg-[#1B5E20] transition-colors flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" /> Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
