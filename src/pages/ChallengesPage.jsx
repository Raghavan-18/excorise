import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Target, Camera, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [proofUrl, setProofUrl] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [challengesRes, submissionsRes] = await Promise.all([
          axios.get('/api/challenges'),
          axios.get('/api/challenges/submissions')
        ]);
        setChallenges(challengesRes.data);
        setSubmissions(submissionsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('/api/challenges/submit', {
        challengeId: selectedChallenge._id,
        proofImageUrl: proofUrl
      });
      // Refresh submissions
      const { data } = await axios.get('/api/challenges/submissions');
      setSubmissions(data);
      setSelectedChallenge(null);
      setProofUrl('');
      alert('Challenge submitted successfully! Waiting for teacher approval.');
    } catch (err) {
      console.error(err);
      alert('Failed to submit challenge');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-20 text-center">Loading challenges...</div>;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-stone-900 mb-2">Eco Challenges</h1>
        <p className="text-stone-500">Take real-world action and prove your impact.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Challenges List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-stone-800 mb-4">Available Challenges</h2>
          {challenges.map((challenge) => {
            const isSubmitted = submissions.some(s => s.challenge._id === challenge._id);
            return (
              <div key={challenge._id} className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-emerald-50 rounded-xl">
                    <Target className="w-6 h-6 text-emerald-600" />
                  </div>
                  <span className="text-emerald-600 font-bold">+{challenge.rewardXP} XP</span>
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-2">{challenge.title}</h3>
                <p className="text-stone-500 text-sm mb-6">{challenge.description}</p>
                
                {isSubmitted ? (
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm bg-emerald-50 w-fit px-3 py-1 rounded-full">
                    <CheckCircle className="w-4 h-4" /> Submitted
                  </div>
                ) : (
                  <button 
                    onClick={() => setSelectedChallenge(challenge)}
                    className="flex items-center gap-2 text-[#2E7D32] font-bold hover:underline"
                  >
                    Take Action <Camera className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Submissions History */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-stone-800 mb-4">Your Submissions</h2>
          <div className="space-y-4">
            {submissions.map((sub) => (
              <div key={sub._id} className="bg-white p-4 rounded-xl border border-stone-100 flex items-center gap-4">
                <img 
                  src={sub.proofImageUrl} 
                  alt="Proof" 
                  className="w-12 h-12 rounded-lg object-cover bg-stone-100"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-stone-800 truncate text-sm">{sub.challenge.title}</h4>
                  <div className="flex items-center gap-1 mt-1">
                    {sub.status === 'pending' && <Clock className="w-3 h-3 text-amber-500" />}
                    {sub.status === 'approved' && <CheckCircle className="w-3 h-3 text-emerald-500" />}
                    {sub.status === 'rejected' && <AlertCircle className="w-3 h-3 text-red-500" />}
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${
                      sub.status === 'pending' ? 'text-amber-500' : 
                      sub.status === 'approved' ? 'text-emerald-500' : 'text-red-500'
                    }`}>
                      {sub.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {submissions.length === 0 && (
              <p className="text-stone-400 text-sm italic">No submissions yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Submission Modal */}
      {selectedChallenge && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-bold text-stone-900 mb-2">Submit Proof</h3>
            <p className="text-stone-500 text-sm mb-6">Upload an image URL showing you completed: <span className="font-bold text-stone-800">{selectedChallenge.title}</span></p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Image URL</label>
                <input
                  type="url"
                  value={proofUrl}
                  onChange={(e) => setProofUrl(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-[#2E7D32] outline-none"
                  placeholder="https://example.com/my-proof.jpg"
                  required
                />
                <p className="text-[10px] text-stone-400 mt-2 italic">In a real app, you would upload a file. For this demo, please provide a direct image URL.</p>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setSelectedChallenge(null)}
                  className="flex-1 py-3 bg-stone-100 text-stone-600 font-bold rounded-xl hover:bg-stone-200 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 bg-[#2E7D32] text-white font-bold rounded-xl shadow-lg shadow-[#2E7D32]/20 hover:bg-[#1B5E20] transition-colors disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
