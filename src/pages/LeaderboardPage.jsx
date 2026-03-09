import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Medal, School, Award } from 'lucide-react';

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const { data } = await axios.get('/api/leaderboard');
        setLeaderboard(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) return <div className="p-20 text-center">Loading leaderboard...</div>;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <header className="text-center mb-12">
        <div className="inline-block p-4 bg-amber-100 rounded-full mb-4">
          <Trophy className="w-10 h-10 text-amber-600" />
        </div>
        <h1 className="text-4xl font-black text-stone-900 mb-2">Eco Leaderboard</h1>
        <p className="text-stone-500">Top environmental champions of the month.</p>
      </header>

      {/* Top 3 Podium */}
      <div className="flex flex-col md:flex-row items-end justify-center gap-4 mb-12">
        {leaderboard.length >= 2 && (
          <div className="flex-1 bg-white p-6 rounded-t-3xl border-x border-t border-stone-100 shadow-sm text-center order-2 md:order-1">
            <div className="w-16 h-16 bg-stone-100 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-stone-400">2</div>
            <h3 className="font-bold text-stone-800 truncate">{leaderboard[1].name}</h3>
            <p className="text-emerald-600 font-black">{leaderboard[1].ecoPoints} pts</p>
            <p className="text-xs text-stone-400 mt-1">{leaderboard[1].school}</p>
          </div>
        )}
        {leaderboard.length >= 1 && (
          <div className="flex-1 bg-white p-8 rounded-t-3xl border-x border-t border-amber-100 shadow-xl text-center z-10 order-1 md:order-2 scale-105">
            <Medal className="w-12 h-12 text-amber-500 mx-auto mb-4" />
            <div className="w-20 h-20 bg-amber-50 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-amber-600 border-4 border-amber-200">1</div>
            <h3 className="text-xl font-black text-stone-900 truncate">{leaderboard[0].name}</h3>
            <p className="text-emerald-600 text-lg font-black">{leaderboard[0].ecoPoints} pts</p>
            <p className="text-sm text-stone-500 mt-1 font-medium">{leaderboard[0].school}</p>
          </div>
        )}
        {leaderboard.length >= 3 && (
          <div className="flex-1 bg-white p-6 rounded-t-3xl border-x border-t border-stone-100 shadow-sm text-center order-3">
            <div className="w-16 h-16 bg-stone-100 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-stone-400">3</div>
            <h3 className="font-bold text-stone-800 truncate">{leaderboard[2].name}</h3>
            <p className="text-emerald-600 font-black">{leaderboard[2].ecoPoints} pts</p>
            <p className="text-xs text-stone-400 mt-1">{leaderboard[2].school}</p>
          </div>
        )}
      </div>

      {/* Full Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-stone-400 uppercase tracking-wider">Rank</th>
              <th className="px-6 py-4 text-xs font-bold text-stone-400 uppercase tracking-wider">Student</th>
              <th className="px-6 py-4 text-xs font-bold text-stone-400 uppercase tracking-wider">School</th>
              <th className="px-6 py-4 text-xs font-bold text-stone-400 uppercase tracking-wider text-right">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-50">
            {leaderboard.map((student, index) => (
              <tr key={student._id} className="hover:bg-stone-50 transition-colors">
                <td className="px-6 py-4">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    index === 0 ? 'bg-amber-100 text-amber-600' :
                    index === 1 ? 'bg-stone-100 text-stone-600' :
                    index === 2 ? 'bg-orange-100 text-orange-600' : 'text-stone-400'
                  }`}>
                    {index + 1}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-xs">
                      {student.name[0]}
                    </div>
                    <div>
                      <p className="font-bold text-stone-800">{student.name}</p>
                      <div className="flex gap-1 mt-0.5">
                        {student.badges.slice(0, 2).map((badge, i) => (
                          <Award key={i} className="w-3 h-3 text-purple-500" title={badge} />
                        ))}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-stone-500">
                  <div className="flex items-center gap-1">
                    <School className="w-3 h-3" /> {student.school}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-black text-emerald-600">{student.ecoPoints}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
