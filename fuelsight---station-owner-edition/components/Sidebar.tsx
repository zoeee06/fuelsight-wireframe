import React from 'react';
import { LayoutDashboard, ShoppingCart, Map, Calculator, Settings as SettingsIcon, LogOut } from 'lucide-react';
import { ViewState, User } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
  isOpen: boolean;
  user: User;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isOpen, user, onLogout }) => {
  // Define all possible nav items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'planner', label: 'Purchase Planner', icon: <ShoppingCart size={20} /> },
    { id: 'roi', label: 'Margins & ROIs', icon: <Calculator size={20} /> },
    { id: 'settings', label: 'Settings', icon: <SettingsIcon size={20} /> },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
      <div className="h-full flex flex-col">
        {/* Logo Area */}
        <div className="px-6 py-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            {/* Custom Logo Icon */}
            <div className="relative w-10 h-10 flex-shrink-0">
               {/* Background Circle */}
               <div className="absolute inset-0 bg-blue-50/50 rounded-full scale-150"></div>
               
               {/* Phone Body */}
               <div className="absolute inset-0 bg-white border-2 border-brand-blue rounded-lg overflow-hidden flex flex-col shadow-sm z-10">
                  {/* Screen */}
                  <div className="flex-1 relative">
                    {/* Dollar Sign */}
                    <div className="absolute top-1 left-1">
                      <div className="w-3 h-3 bg-green-50 rounded-full flex items-center justify-center">
                        <span className="text-[8px] font-bold text-green-600">$</span>
                      </div>
                    </div>
                    {/* Bars */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-end gap-[1px]">
                      <div className="w-1.5 h-2 bg-blue-300 rounded-t-sm"></div>
                      <div className="w-1.5 h-3 bg-blue-400 rounded-t-sm"></div>
                      <div className="w-1.5 h-5 bg-brand-blue rounded-t-sm"></div>
                    </div>
                    {/* Trend Line */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 40 40">
                       <path d="M10 25 L20 15 L30 10" fill="none" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  {/* Home Button */}
                  <div className="h-1.5 w-full bg-blue-50/30 border-t border-gray-100 flex items-center justify-center">
                    <div className="w-1 h-1 bg-brand-blue rounded-full"></div>
                  </div>
               </div>

               {/* Connection Arm */}
               <div className="absolute top-[30%] -right-2 w-4 h-1 bg-brand-orange rounded-full z-0"></div>
               <div className="absolute top-[30%] -right-2.5 w-2 h-2 bg-brand-orange rounded-full border-2 border-white translate-y-[-2px] z-20"></div>
            </div>

            {/* Logo Text */}
            <div className="flex flex-col justify-center">
              <h1 className="text-2xl font-bold tracking-tight leading-none">
                <span className="text-brand-blue">Fuel</span><span className="text-brand-orange">Sight</span>
              </h1>
            </div>
          </div>
          <p className="text-[10px] text-gray-500 font-bold tracking-tight mt-1 ml-1">Fuel Purchasing Intelligence</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id as ViewState)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                currentView === item.id 
                  ? 'bg-blue-50 text-brand-blue' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* User Profile / Footer */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border border-gray-200">
               <img src={user.avatar} alt="User" className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-gray-800 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.title}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-2 text-gray-500 hover:text-red-500 px-4 py-2 text-sm font-medium transition-colors"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
};