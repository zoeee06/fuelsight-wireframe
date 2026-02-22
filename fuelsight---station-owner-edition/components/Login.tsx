import React from 'react';
import { Store, Building2, ArrowRight } from 'lucide-react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const handleLogin = () => {
    onLogin({
      name: 'Cody Parker',
      title: 'Owner - Station #104',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cody',
      age: 45,
      roleDescription: 'Owner-Operator',
      location: 'Suburban U.S. town',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-brand-darkBlue to-brand-blue flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row animate-fade-in">
        
        {/* Left Side - Brand */}
        <div className="md:w-1/2 p-12 flex flex-col justify-between bg-slate-50 relative overflow-hidden">
          <div className="relative z-10">
            {/* Custom Logo Implementation */}
            <div className="flex items-center gap-4 mb-8">
              {/* Custom Icon */}
              <div className="relative w-14 h-14 flex-shrink-0">
                 {/* Background Circle */}
                 <div className="absolute inset-0 bg-blue-50/30 rounded-full scale-[1.6]"></div>
                 
                 {/* Phone Body */}
                 <div className="absolute inset-0 bg-white border-[2.5px] border-brand-blue rounded-xl overflow-hidden flex flex-col shadow-lg z-10">
                    {/* Screen */}
                    <div className="flex-1 relative bg-gradient-to-b from-blue-50/10 to-transparent">
                      {/* Dollar Sign */}
                      <div className="absolute top-1.5 left-1.5">
                        <div className="w-4 h-4 bg-green-50 rounded-full flex items-center justify-center border border-green-100">
                          <span className="text-[9px] font-bold text-green-600">$</span>
                        </div>
                      </div>
                      {/* Bars */}
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-end gap-[2px]">
                        <div className="w-2 h-3 bg-blue-300 rounded-t-sm"></div>
                        <div className="w-2 h-5 bg-blue-400 rounded-t-sm"></div>
                        <div className="w-2 h-7 bg-brand-blue rounded-t-sm"></div>
                      </div>
                      {/* Trend Line */}
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 50 50">
                         <path d="M12 35 L25 20 L38 12" fill="none" stroke="#FF6B35" strokeWidth="3" strokeLinecap="round" />
                         <circle cx="38" cy="12" r="2" fill="#FF6B35" />
                      </svg>
                    </div>
                    {/* Home Button */}
                    <div className="h-2.5 w-full bg-blue-50/30 border-t border-gray-100 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-brand-blue rounded-full"></div>
                    </div>
                 </div>

                 {/* Connection Arm */}
                 <div className="absolute top-[30%] -right-3 w-6 h-1.5 bg-brand-orange rounded-full z-0"></div>
                 <div className="absolute top-[30%] -right-4 w-3 h-3 bg-brand-orange rounded-full border-[2.5px] border-white translate-y-[-3px] z-20"></div>
              </div>

              {/* Text */}
              <div>
                <h1 className="text-4xl font-bold tracking-tight leading-none">
                  <span className="text-brand-blue">Fuel</span><span className="text-brand-orange">Sight</span>
                </h1>
                <p className="text-sm text-gray-400 font-bold tracking-tight mt-0.5">Fuel Purchasing Intelligence</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mb-4 leading-tight">
              Insight...<br/> Foresight...<br/> <span className="text-brand-blue">FuelSight.</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              The advanced fuel purchasing intelligence platform designed for the modern U.S. gasoline market. Optimize inventory, predict prices, and maximize margins.
            </p>
          </div>
          
          <div className="relative z-10 mt-12">
            <div className="flex -space-x-2">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                   <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="user" />
                 </div>
               ))}
            </div>
            <p className="text-xs text-gray-500 mt-2 font-medium">Trusted by 500+ independent owners</p>
          </div>

          {/* Decorative Circle */}
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl"></div>
          <div className="absolute top-12 -left-12 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl"></div>
        </div>

        {/* Right Side - Login Options */}
        <div className="md:w-1/2 p-12 bg-white flex flex-col justify-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800">Welcome Back</h3>
            <p className="text-sm text-gray-500">Sign in to manage your station's fuel purchasing.</p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={handleLogin}
              className="w-full group relative flex items-center p-6 bg-brand-blue text-white rounded-xl hover:bg-brand-darkBlue transition-all shadow-lg shadow-blue-200"
            >
              <div className="flex-1 text-center">
                <h4 className="text-lg font-bold">Enter Dashboard</h4>
                <p className="text-blue-100 text-sm">Access station #104 insights</p>
              </div>
              <ArrowRight className="text-white" size={24} />
            </button>
          </div>

          <div className="mt-12 text-center">
            <p className="text-xs text-gray-400">
              By signing in, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};