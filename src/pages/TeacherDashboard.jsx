import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import { Users, CheckCircle, Clock, AlertCircle, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    pendingSubmissions: 0,
    totalStudents: 0,
    approvedChallenges: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get('/api/challenges/submissions');
        const pending = data.filter(s => s.status === 'pending').length;
        const approved = data.filter(s => s.status === 'approved').length;
        
        // Mocking total students for now as we don't have a specific endpoint
        setStats({
          pendingSubmissions: pending,
          totalStudents: 42, // Placeholder
          approvedChallenges: approved
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-8">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-stone-900 mb-2">Teacher Panel</h1>
          <p className="text-stone-500">Manage your school's environmental progress.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-stone-200 flex items-center gap-2">
          <div className="w-8 h-8 bg-[#2E7D32] rounded-full flex items-center justify-center text-white font-bold text-xs">
            {user.name[0]}
          </div>
          <span className="font-bold text-stone-700">{user.school}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <div className="p-3 bg-amber-100 rounded-xl w-fit mb-4">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <h3 className="text-stone-500 text-sm font-medium">Pending Approvals</h3>
          <p className="text-3xl font-bold text-stone-800">{stats.pendingSubmissions}</p>
          <Link to="/teacher/submissions" className="text-xs text-amber-600 font-bold mt-4 flex items-center gap-1 hover:underline">
            Review Now <ChevronRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <div className="p-3 bg-emerald-100 rounded-xl w-fit mb-4">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
          </div>
          <h3 className="text-stone-500 text-sm font-medium">Approved Challenges</h3>
          <p className="text-3xl font-bold text-stone-800">{stats.approvedChallenges}</p>
          <p className="text-xs text-stone-400 mt-4">Total impact created</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <div className="p-3 bg-blue-100 rounded-xl w-fit mb-4">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-stone-500 text-sm font-medium">Active Students</h3>
          <p className="text-3xl font-bold text-stone-800">{stats.totalStudents}</p>
          <p className="text-xs text-stone-400 mt-4">In your school</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
          <h3 className="text-xl font-bold text-stone-800 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-6 bg-stone-50 rounded-2xl border border-stone-100 hover:border-[#2E7D32] hover:bg-[#2E7D32]/5 transition-all text-left group">
              <div className="p-2 bg-white rounded-lg w-fit mb-3 shadow-sm group-hover:bg-[#2E7D32] transition-colors">
                <AlertCircle className="w-5 h-5 text-[#2E7D32] group-hover:text-white" />
              </div>
              <h4 className="font-bold text-stone-800">Create Challenge</h4>
              <p className="text-xs text-stone-500 mt-1">Add a new eco task for students.</p>
            </button>
            <button className="p-6 bg-stone-50 rounded-2xl border border-stone-100 hover:border-[#2E7D32] hover:bg-[#2E7D32]/5 transition-all text-left group">
              <div className="p-2 bg-white rounded-lg w-fit mb-3 shadow-sm group-hover:bg-[#2E7D32] transition-colors">
                <Users className="w-5 h-5 text-[#2E7D32] group-hover:text-white" />
              </div>
              <h4 className="font-bold text-stone-800">Student Reports</h4>
              <p className="text-xs text-stone-500 mt-1">Export participation data.</p>
            </button>
          </div>
        </section>

        <section className="bg-[#2E7D32] p-8 rounded-3xl text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4">Environmental Impact</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-emerald-100">Trees Planted</span>
                <span className="font-bold text-xl">128</span>
              </div>
              <div className="w-full bg-white/20 h-1.5 rounded-full">
                <div className="bg-white h-full w-[65%] rounded-full"></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-emerald-100">Plastic Reduced</span>
                <span className="font-bold text-xl">450 kg</span>
              </div>
              <div className="w-full bg-white/20 h-1.5 rounded-full">
                <div className="bg-white h-full w-[80%] rounded-full"></div>
              </div>
            </div>
          </div>
          <CheckCircle className="absolute -right-8 -bottom-8 w-48 h-48 text-white/10" />
        </section>
      </div>
    </div>
  );
}
