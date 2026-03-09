import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Leaf } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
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

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#2E7D32]/5">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-[#2E7D32]/10">
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-[#2E7D32] rounded-full mb-4">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#2E7D32]">EcoRise</h1>
          <p className="text-stone-500">Sign in (Dummy Mode)</p>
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
        
        <div className="mt-6 p-4 bg-stone-50 rounded-xl border border-stone-100">
          <p className="text-xs text-stone-500 text-center">
            Tip: Use any email. Include "teacher" in email to see teacher panel.
          </p>
        </div>
      </div>
    </div>
  );
}
