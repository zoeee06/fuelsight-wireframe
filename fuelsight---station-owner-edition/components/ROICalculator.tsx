import React, { useState } from 'react';
import { Calculator, PieChart, TrendingUp, Check, Activity, DollarSign } from 'lucide-react';

export const ROICalculator: React.FC = () => {
  const [monthlyGallons, setMonthlyGallons] = useState<number>(30000);
  const [priceSwing, setPriceSwing] = useState<number>(0.15); // Cents per gallon saved
  
  // Margin Watch State
  const [streetPrice, setStreetPrice] = useState<number>(3.89);
  const [costBasis, setCostBasis] = useState<number>(3.45);

  const SUBSCRIPTION_COST = 49;
  
  // ROI Logic
  const estimatedSavings = monthlyGallons * (priceSwing * 0.7);
  const annualSavings = estimatedSavings * 12;
  const annualCost = SUBSCRIPTION_COST * 12;
  const roi = ((annualSavings - annualCost) / annualCost) * 100;

  // Margin Watch Logic
  const spread = streetPrice - costBasis;
  const marginPercentage = (spread / streetPrice) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fade-in pb-12">
      {/* Margin Watch Section */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">Margin Watch</h2>
          <p className="text-gray-500 mt-2">Real-time tracking of your fuel profitability.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="text-brand-orange" size={20} />
              <h3 className="font-bold text-gray-800">Live Parameters</h3>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Current Street Price</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-gray-400">$</span>
                <input 
                  type="number"
                  step="0.01"
                  value={streetPrice}
                  onChange={(e) => setStreetPrice(Number(e.target.value))}
                  className="w-full p-3 pl-7 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Inventory Cost Basis</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-gray-400">$</span>
                <input 
                  type="number"
                  step="0.01"
                  value={costBasis}
                  onChange={(e) => setCostBasis(Number(e.target.value))}
                  className="w-full p-3 pl-7 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"
                />
              </div>
              <p className="text-[10px] text-gray-400 mt-2 italic">Weighted average cost of fuel currently in tanks.</p>
            </div>
          </div>

          {/* Result Card */}
          <div className="md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white relative overflow-hidden flex flex-col justify-between shadow-xl">
            {/* Decoration */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-brand-orange opacity-10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">Current Spread</p>
                <h4 className="text-6xl font-black text-brand-orange">${spread.toFixed(2)}<span className="text-2xl font-normal text-slate-400 ml-2">/gal</span></h4>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                <DollarSign className="text-brand-orange" size={32} />
              </div>
            </div>

            <div className="relative z-10 mt-8 grid grid-cols-2 gap-6">
              <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                <p className="text-slate-400 text-xs uppercase font-bold mb-1">Gross Margin</p>
                <p className="text-2xl font-bold">{marginPercentage.toFixed(1)}%</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                <p className="text-slate-400 text-xs uppercase font-bold mb-1">Status</p>
                <p className={`text-2xl font-bold ${spread > 0.3 ? 'text-green-400' : 'text-yellow-400'}`}>
                  {spread > 0.4 ? 'Excellent' : spread > 0.25 ? 'Healthy' : 'Tight'}
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-8 p-4 bg-brand-orange/10 border border-brand-orange/20 rounded-xl">
              <p className="text-sm text-slate-200">
                <span className="font-bold text-brand-orange">Insight:</span> Your current margin is {spread > 0.3 ? 'above' : 'below'} the regional average of $0.32. {spread < 0.3 && 'Consider adjusting street price if local competition allows.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">Margins & ROIs</h2>
          <p className="text-gray-500 mt-2">See how much FuelSight can save your business.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Input Side */}
          <div className="p-8 bg-gray-50">
            <div className="flex items-center gap-2 mb-6">
              <Calculator className="text-brand-blue" />
              <h3 className="text-xl font-bold text-gray-800">Your Metrics</h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Monthly Purchase Volume</label>
                <div className="relative">
                  <input 
                    type="number"
                    value={monthlyGallons}
                    onChange={(e) => setMonthlyGallons(Number(e.target.value))}
                    className="w-full p-3 pl-4 pr-12 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                  />
                  <span className="absolute right-4 top-3 text-gray-400 font-medium">gal</span>
                </div>
                <input 
                  type="range" 
                  min="1000" 
                  max="100000" 
                  step="1000"
                  value={monthlyGallons}
                  onChange={(e) => setMonthlyGallons(Number(e.target.value))}
                  className="w-full mt-3 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Avg. Market Volatility (Price Swing)</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-gray-400 font-medium">$</span>
                  <input 
                    type="number"
                    step="0.01"
                    value={priceSwing}
                    onChange={(e) => setPriceSwing(Number(e.target.value))}
                    className="w-full p-3 pl-8 pr-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Typical range: $0.10 - $0.30 per gallon swing per week.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-4">Subscription Cost</h4>
              <div className="flex items-center justify-between bg-white p-4 rounded-lg border border-gray-200">
                <span className="text-gray-600">Pro Plan</span>
                <span className="font-bold text-gray-900">$49<span className="text-sm font-normal text-gray-500">/mo</span></span>
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="p-8 flex flex-col justify-center bg-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue opacity-5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>

            <div className="relative z-10 text-center space-y-8">
              <div>
                <p className="text-gray-500 font-medium uppercase tracking-wide text-sm">Estimated Annual Savings</p>
                <h3 className="text-5xl font-extrabold text-brand-blue mt-2">
                  ${Math.round(annualSavings).toLocaleString()}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 uppercase font-bold">Monthly Net</p>
                  <p className="text-xl font-bold text-green-700">+${Math.round(estimatedSavings - SUBSCRIPTION_COST).toLocaleString()}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 uppercase font-bold">ROI</p>
                  <p className="text-xl font-bold text-brand-blue">{Math.round(roi).toLocaleString()}%</p>
                </div>
              </div>

              <div className="space-y-3 pt-4 text-left">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="bg-green-100 text-green-600 rounded-full p-1"><Check size={12}/></div>
                  <span>Pays for itself in day 1</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="bg-green-100 text-green-600 rounded-full p-1"><Check size={12}/></div>
                  <span>Reduce inventory risk</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="bg-green-100 text-green-600 rounded-full p-1"><Check size={12}/></div>
                  <span>Automated purchase alerts</span>
                </div>
              </div>

              <button className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-3 rounded-lg shadow-lg transform transition hover:scale-105">
                Start Your Free Trial
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};