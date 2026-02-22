import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PurchasePlanner } from './components/PurchasePlanner';
import { ROICalculator } from './components/ROICalculator';
import { Settings } from './components/Settings';
import { Login } from './components/Login';
import { ViewState, User } from './types';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [regionId, setRegionId] = useState<string>('national');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard regionId={regionId} setRegionId={setRegionId} user={user} />;
      case 'planner':
        return <PurchasePlanner />;
      case 'roi':
        return <ROICalculator />;
      case 'settings':
        return <Settings user={user} />;
      default:
        return <Dashboard regionId={regionId} setRegionId={setRegionId} user={user} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] text-slate-800 overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        currentView={currentView} 
        setCurrentView={(view) => {
          setCurrentView(view);
          setIsSidebarOpen(false); // Close sidebar on mobile select
        }} 
        isOpen={isSidebarOpen}
        user={user}
        onLogout={() => setUser(null)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <div className="font-bold text-brand-blue text-xl">Fuel<span className="text-brand-orange">Sight</span></div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Content Overlay for mobile sidebar */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scroll">
          <div className="max-w-7xl mx-auto h-full">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;