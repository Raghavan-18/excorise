import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';

// Pages
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import LessonsPage from './pages/LessonsPage.jsx';
import LessonDetails from './pages/LessonDetails.jsx';
import QuizPage from './pages/QuizPage.jsx';
import ChallengesPage from './pages/ChallengesPage.jsx';
import LeaderboardPage from './pages/LeaderboardPage.jsx';
import TeacherDashboard from './pages/TeacherDashboard.jsx';
import SubmissionApproval from './pages/SubmissionApproval.jsx';

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            <Route path="/" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            
            <Route path="/lessons" element={
              <PrivateRoute>
                <LessonsPage />
              </PrivateRoute>
            } />
            
            <Route path="/lessons/:id" element={
              <PrivateRoute>
                <LessonDetails />
              </PrivateRoute>
            } />

            <Route path="/quiz/:id" element={
              <PrivateRoute>
                <QuizPage />
              </PrivateRoute>
            } />

            <Route path="/challenges" element={
              <PrivateRoute>
                <ChallengesPage />
              </PrivateRoute>
            } />

            <Route path="/leaderboard" element={
              <PrivateRoute>
                <LeaderboardPage />
              </PrivateRoute>
            } />

            {/* Teacher Routes */}
            <Route path="/teacher" element={
              <PrivateRoute roles={['teacher', 'admin']}>
                <TeacherDashboard />
              </PrivateRoute>
            } />

            <Route path="/teacher/submissions" element={
              <PrivateRoute roles={['teacher', 'admin']}>
                <SubmissionApproval />
              </PrivateRoute>
            } />

          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
