import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ProjectDetail from './pages/ProjectDetail';
import Ledger from './pages/Ledger';
import Pretext from './pages/Pretext';
import Auth from './pages/Auth';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './contexts/AuthContext';

function App() {
  const [appReady, setAppReady] = useState(false);
  const [initProgress, setInitProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const initApp = async () => {
      try {
        await Promise.all([
          new Promise((resolve) => setTimeout(resolve, 1000)), // Auth
          new Promise((resolve) => setTimeout(resolve, 1500)), // Spline placeholder
          new Promise((resolve) => setTimeout(resolve, 1200)), // Firestore
        ]);
        setAppReady(true);
      } catch (error) {
        console.error("Init error:", error);
      }
    };
    initApp();
  }, []);

  if (!appReady) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mx-auto mb-8"></div>
          <p className="text-slate-400 text-sm mb-2">Initializing Administrative Infrastructure...</p>
          <div className="w-64 h-2 bg-slate-800 rounded-full overflow-hidden mx-auto">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all" style={{ width: `${Math.min(initProgress, 100)}%` }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/pretext" element={<Pretext />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/projects/:id" element={
            <ProtectedRoute>
              <Layout>
                <ProjectDetail />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/ledger" element={
            <ProtectedRoute>
              <Layout>
                <Ledger />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/" element={<Navigate to="/pretext" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}


export default App;
