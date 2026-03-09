import React, { useState } from 'react';
import { Target, Camera, CheckCircle, Clock } from 'lucide-react';
import { MOCK_CHALLENGES } from '../data/mockData.js';

export default function ChallengesPage() {
  const [submissions, setSubmissions] = useState([
    { id: 's1', challenge: MOCK_CHALLENGES[0], status: 'approved', proofImageUrl: 'https://picsum.photos/seed/tree/200' }
  ]);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [proofUrl, setProofUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newSub = {
      id: Date.now().toString(),
      challenge: selectedChallenge,
      status: 'pending',
      proofImageUrl: proofUrl
    };
    setSubmissions([newSub, ...submissions]);
    setSelectedChallenge(null);
    setProofUrl('');
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-stone-900 mb-2">Eco Challenges</h1>
        <p className="text-stone-500">Take real-world action (Dummy Mode).</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {MOCK_CHALLENGES.map((challenge) => (
            <div key={challenge.id} className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm">
              <h3 className="text-xl font-bold text-stone-800 mb-2">{challenge.title}</h3>
              <p className="text-stone-500 text-sm mb-6">{challenge.description}</p>
              <button onClick={() => setSelectedChallenge(challenge)} className="text-[#2E7D32] font-bold flex items-center gap-2">
                Take Action <Camera className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-stone-800 mb-4">Your Submissions</h2>
          {submissions.map((sub) => (
            <div key={sub.id} className="bg-white p-4 rounded-xl border border-stone-100 flex items-center gap-4">
              <img src={sub.proofImageUrl} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
              <div>
                <h4 className="font-bold text-stone-800 text-sm">{sub.challenge.title}</h4>
                <span className="text-[10px] font-bold uppercase text-emerald-500">{sub.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedChallenge && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold mb-4">Submit Proof</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="url"
                value={proofUrl}
                onChange={(e) => setProofUrl(e.target.value)}
                className="w-full px-4 py-3 border rounded-xl"
                placeholder="Image URL"
                required
              />
              <div className="flex gap-3">
                <button type="button" onClick={() => setSelectedChallenge(null)} className="flex-1 py-3 bg-stone-100 rounded-xl">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-[#2E7D32] text-white rounded-xl">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
