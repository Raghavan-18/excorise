import React from 'react';
import { Trophy, Medal, School } from 'lucide-react';
import { MOCK_LEADERBOARD } from '../data/mockData.js';

export default function LeaderboardPage() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <header className="text-center mb-12">
        <div className="inline-block p-4 bg-amber-100 rounded-full mb-4">
          <Trophy className="w-10 h-10 text-amber-600" />
        </div>
        <h1 className="text-4xl font-black text-stone-900 mb-2">Eco Leaderboard</h1>
        <p className="text-stone-500">Top champions (Dummy Mode).</p>
      </header>

      <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-stone-400 uppercase">Rank</th>
              <th className="px-6 py-4 text-xs font-bold text-stone-400 uppercase">Student</th>
              <th className="px-6 py-4 text-xs font-bold text-stone-400 uppercase text-right">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-50">
            {MOCK_LEADERBOARD.map((student, index) => (
              <tr key={student._id} className="hover:bg-stone-50">
                <td className="px-6 py-4 font-bold text-stone-400">{index + 1}</td>
                <td className="px-6 py-4">
                  <p className="font-bold text-stone-800">{student.name}</p>
                  <p className="text-xs text-stone-500">{student.school}</p>
                </td>
                <td className="px-6 py-4 text-right font-black text-emerald-600">{student.ecoPoints}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
