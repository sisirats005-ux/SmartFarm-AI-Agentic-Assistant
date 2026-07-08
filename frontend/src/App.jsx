import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

import Sidebar from './components/Sidebar';
import Copilot from './components/Copilot';

import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ChatInterface from './pages/ChatInterface';
import CropRecommender from './pages/CropRecommender';
import FertilizerAdv from './pages/FertilizerAdv';
import PestDiagnostic from './pages/PestDiagnostic';
import WeatherIrrigation from './pages/WeatherIrrigation';
import MarketInsights from './pages/MarketInsights';
import GovSchemes from './pages/GovSchemes';
import FarmPlanner from './pages/FarmPlanner';
import ProfileSettings from './pages/ProfileSettings';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AppContent() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAuth, setShowAuth] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center gap-4">
        <span className="text-4xl animate-bounce">🌱</span>
        <span className="text-sm font-semibold tracking-wider text-gray-500 font-primary uppercase animate-pulse">
          Initializing SmartFarm AI...
        </span>
      </div>
    );
  }

  // Redirect to Landing if not authenticated
  if (!user) {
    if (showAuth) {
      return <AuthPage onBackToLanding={() => setShowAuth(false)} />;
    }
    return <LandingPage onGetStarted={() => setShowAuth(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} user={user} />;
      case 'chat':
        return <ChatInterface />;
      case 'crop':
        return <CropRecommender />;
      case 'fertilizer':
        return <FertilizerAdv />;
      case 'pest':
        return <PestDiagnostic />;
      case 'weather':
        return <WeatherIrrigation />;
      case 'market':
        return <MarketInsights />;
      case 'schemes':
        return <GovSchemes />;
      case 'planner':
        return <FarmPlanner />;
      case 'profile':
        return <ProfileSettings />;
      default:
        return <Dashboard setActiveTab={setActiveTab} user={user} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-obsidian text-gray-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-6xl mx-auto">
        <div className="fade-in">
          {renderContent()}
        </div>
      </main>
      <Copilot />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AppContent />
        <Toaster 
          position="top-right" 
          toastOptions={{
            style: {
              background: '#0a0f16',
              color: '#f3f4f6',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              fontFamily: 'Plus Jakarta Sans',
              fontSize: '13px'
            }
          }}
        />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
