import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Leaf, Database as DbIcon } from 'lucide-react';
import axios from 'axios';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [seeding, setSeeding] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await axios.post('/api/seed');
      alert('Database seeded with lessons and challenges! You can now register and explore.');
    } catch (err) {
      alert('Seeding failed.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#2E7D32]/5">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-[#2E7D32]/10">
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-[#2E7D32] rounded-full mb-4">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#2E7D32]">EcoRise</h1>
          <p className="text-stone-500">Sign in to your account</p>
        </div>

        {error && <div className="p-3 mb-4 text-sm text-red-500 bg-red-50 rounded-lg">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent outline-none transition-all"
              placeholder="student@school.edu"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-semibold rounded-lg shadow-md transition-colors"
          >
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-stone-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#2E7D32] font-semibold hover:underline">
            Register here
          </Link>
        </p>

        <div className="mt-8 pt-6 border-t border-stone-100">
          <button 
            onClick={handleSeed}
            disabled={seeding}
            className="w-full py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <DbIcon className="w-4 h-4" /> {seeding ? 'Seeding...' : 'Seed Database with Demo Data'}
          </button>
          <p className="text-[10px] text-stone-400 text-center mt-2">Click this to populate lessons and challenges if the app is empty.</p>
        </div>
      </div>
    </div>
  );
}
