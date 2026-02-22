import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine 
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, TrendingUp, AlertTriangle, Droplet, DollarSign, Activity, MapPin } from 'lucide-react';
import { MOCK_PRICE_DATA, REGIONS } from '../constants';
import { User } from '../types';

interface DashboardProps {
  regionId: string;
  setRegionId: (id: string) => void;
  user: User;
}

export const Dashboard: React.FC<DashboardProps> = ({ regionId, setRegionId, user }) => {
  const currentRegion = REGIONS.find(r => r.id === regionId) || REGIONS[0];
  
  // Find current price (last known actual price)
  const currentPriceData = MOCK_PRICE_DATA.find(d => d.date === 'Today') || MOCK_PRICE_DATA[MOCK_PRICE_DATA.length - 1];
  const currentPrice = currentPriceData.price || currentPriceData.forecast || 0;

  // Simple recommendation logic based on next few forecast points
  const futurePoints = MOCK_PRICE_DATA.filter(d => d.forecast && d.date !== 'Today');
  const nextPrice = futurePoints[0]?.forecast || 0;
  const trendDirection = nextPrice > currentPrice ? 'up' : 'down';
  
  const recommendation = trendDirection === 'up' ? "Buy Now" : "Wait";
  const recommendationColor = trendDirection === 'up' ? "text-green-600" : "text-brand-orange";
  const recommendationBg = trendDirection === 'up' ? "bg-green-50" : "bg-orange-50";

  // Role specific data overrides
  const inventoryValue = 15; // Retailer low
  const inventoryLabel = "Station #104 Tank";
  const inventorySub = "3,000 gal remaining (Critical)";
  const inventoryColor = inventoryValue < 20 ? "bg-red-50 text-red-600" : "bg-blue-50 text-brand-blue";
  const inventoryBarColor = inventoryValue < 20 ? "bg-red-500" : "bg-brand-blue";

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header & Region Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Station Dashboard
          </h2>
          <p className="text-gray-500 text-sm">
            Real-time insights for {user.title}
          </p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm border border-gray-200">
          <span className="text-sm font-medium text-gray-500 pl-2">
            Market Context:
          </span>
          <select 
            value={regionId}
            onChange={(e) => setRegionId(e.target.value)}
            className="bg-transparent font-semibold text-gray-800 focus:outline-none cursor-pointer"
          >
            {REGIONS.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Local Street Price
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">${currentPrice.toFixed(3)}</h3>
            </div>
            <div className={`p-2 rounded-full ${currentRegion.trend === 'up' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
              {currentRegion.trend === 'up' ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className={currentRegion.trend === 'up' ? 'text-red-600' : 'text-green-600'}>
              {currentRegion.trend === 'up' ? '+2.4%' : '-1.2%'}
            </span>
            <span className="text-gray-400 ml-2">vs last week</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">{inventoryLabel}</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{inventoryValue}%</h3>
            </div>
            <div className={`p-2 rounded-full ${inventoryColor}`}>
              <Droplet size={20} />
            </div>
          </div>
          <div className="mt-4 w-full bg-gray-100 rounded-full h-2">
            <div className={`h-2 rounded-full ${inventoryBarColor}`} style={{ width: `${inventoryValue}%` }}></div>
          </div>
          <p className="text-xs text-gray-400 mt-2">{inventorySub}</p>
        </div>

        {/* Smart Buy Recommendation - The "Hero" Feature */}
        <div className={`col-span-1 lg:col-span-2 ${recommendationBg} p-5 rounded-xl shadow-sm border ${trendDirection === 'up' ? 'border-green-200' : 'border-brand-lightOrange'} relative overflow-hidden`}>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded bg-white/60 ${recommendationColor}`}>
                    AI Recommendation
                  </span>
                  <span className="text-xs font-medium text-gray-500 bg-white/60 px-2 py-1 rounded">
                    Confidence: 87%
                  </span>
                </div>
                <h3 className={`text-4xl font-extrabold mt-3 ${recommendationColor}`}>
                  {recommendation}
                </h3>
              </div>
              <div className={`p-3 rounded-full bg-white shadow-sm ${recommendationColor}`}>
                 {trendDirection === 'up' ? <TrendingUp size={32} /> : <DollarSign size={32} />}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-gray-700 font-medium">
                {trendDirection === 'up' 
                  ? "Prices are projected to rise by $0.12 in the next 48h."
                  : "Prices are dropping. Hold inventory if possible."}
              </p>
              {trendDirection === 'up' && (
                <p className="text-sm text-gray-600 mt-1">
                  Est. savings: <span className="font-bold text-gray-900">$450</span> on next fill.
                </p>
              )}
            </div>
          </div>
          {/* Decorative background element */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white opacity-20 rounded-full blur-2xl"></div>
        </div>
      </div>

      {/* Main Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-gray-800">
              Local Price Forecast (30 Day)
            </h3>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 bg-brand-blue rounded-full"></span>
                <span className="text-gray-500">Historical</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 bg-brand-orange rounded-full border border-dashed"></span>
                <span className="text-gray-500">Forecast</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_PRICE_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0077BE" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0077BE" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#FF6B35" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis domain={['auto', 'auto']} axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`$${value.toFixed(3)}`, 'Price']}
                />
                <ReferenceLine x="Today" stroke="#94a3b8" strokeDasharray="3 3" label={{ value: "Today", position: 'insideTopLeft', fill: '#94a3b8', fontSize: 12 }} />
                
                {/* Historical Area */}
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#0077BE" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorPrice)" 
                  connectNulls={true} // Important to connect to forecast
                />
                
                {/* Forecast Area - only renders where forecast is present */}
                <Area 
                  type="monotone" 
                  dataKey="forecast" 
                  stroke="#FF6B35" 
                  strokeDasharray="5 5"
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorForecast)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Volatility & Quick Stats */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-800 mb-4">
              Local Volatility
            </h3>
            <div className="flex flex-col items-center justify-center py-6">
              <div className={`relative flex items-center justify-center w-32 h-32 rounded-full border-8 ${currentRegion.volatility === 'High' ? 'border-red-100 text-red-600' : currentRegion.volatility === 'Medium' ? 'border-orange-100 text-brand-orange' : 'border-green-100 text-green-600'}`}>
                <Activity size={40} />
                <div className="absolute -bottom-2 bg-white px-2 py-1 rounded shadow-sm border text-xs font-bold uppercase tracking-wide">
                  {currentRegion.volatility}
                </div>
              </div>
              <p className="text-center text-sm text-gray-500 mt-4 px-4">
                Prices are fluctuating more than usual in your zip code.
                {' '}
                {currentRegion.volatility === 'High' ? 'Caution recommended.' : 'Safe to plan bulk orders.'}
              </p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-brand-blue to-brand-darkBlue p-6 rounded-xl shadow-md text-white">
            <h3 className="font-bold text-lg mb-2">Upgrade to Pro</h3>
            <p className="text-blue-100 text-sm mb-4">Unlock 60-day forecasts and API access for automated ordering.</p>
            <button className="w-full py-2 bg-white text-brand-blue font-semibold rounded-lg hover:bg-blue-50 transition-colors">
              View Plans
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};