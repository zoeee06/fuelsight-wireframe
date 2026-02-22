import React, { useState, useEffect } from 'react';
import { Truck, DollarSign, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { MOCK_PRICE_DATA } from '../constants';

export const PurchasePlanner: React.FC = () => {
  const [tankCapacity, setTankCapacity] = useState<number>(20000);
  const [currentLevel, setCurrentLevel] = useState<number>(30); // Percentage
  const [purchaseAmount, setPurchaseAmount] = useState<number>(10000);

  // Derived values
  const currentGallons = (currentLevel / 100) * tankCapacity;
  const maxFill = tankCapacity - currentGallons;
  
  // Ensure purchase amount doesn't exceed capacity
  useEffect(() => {
    if (purchaseAmount > maxFill) setPurchaseAmount(maxFill);
  }, [maxFill, purchaseAmount]);

  // Mock forecast logic
  const currentPrice = MOCK_PRICE_DATA.find(d => d.date === 'Today')?.price || 3.45;
  const forecastedPrice = MOCK_PRICE_DATA[MOCK_PRICE_DATA.length - 1].forecast || 3.55; // Next few days
  const priceDiff = forecastedPrice - currentPrice;
  const savings = purchaseAmount * Math.abs(priceDiff);
  
  const recommendation = priceDiff > 0 ? "Buy Now" : "Wait";
  const riskLevel = currentLevel < 15 ? "High" : currentLevel < 40 ? "Medium" : "Low";

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Purchase Planner</h2>
        <p className="text-gray-500 mt-2">Optimize your order volume based on real-time price predictions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-blue-50 rounded-lg text-brand-blue">
              <Truck size={20} />
            </div>
            <h3 className="font-bold text-lg">Station Parameters</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Total Tank Capacity (gallons)</label>
            <input 
              type="number" 
              value={tankCapacity}
              onChange={(e) => setTankCapacity(Number(e.target.value))}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-all"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="block text-sm font-medium text-gray-700">Current Inventory Level</label>
              <span className="text-sm font-bold text-brand-blue">{currentLevel}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={currentLevel}
              onChange={(e) => setCurrentLevel(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-blue"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>Empty</span>
              <span>{Math.round(currentGallons).toLocaleString()} gal</span>
              <span>Full</span>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
             <div className="flex justify-between mb-1">
              <label className="block text-sm font-medium text-gray-700">Planned Purchase Amount</label>
              <span className="text-sm font-bold text-brand-orange">{purchaseAmount.toLocaleString()} gal</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max={maxFill} 
              step="100"
              value={purchaseAmount}
              onChange={(e) => setPurchaseAmount(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-orange"
            />
            <p className="text-xs text-right text-gray-400 mt-1">Max fill: {Math.round(maxFill).toLocaleString()} gal</p>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full flex flex-col justify-center">
            <h3 className="font-bold text-lg text-gray-800 mb-6">Order Analysis</h3>
            
            <div className="space-y-6">
              <div className={`p-4 rounded-lg flex items-center justify-between ${recommendation === 'Buy Now' ? 'bg-green-50 border border-green-100' : 'bg-orange-50 border border-orange-100'}`}>
                <div>
                  <p className="text-sm font-medium text-gray-600">Recommendation</p>
                  <p className={`text-2xl font-bold ${recommendation === 'Buy Now' ? 'text-green-700' : 'text-brand-orange'}`}>{recommendation}</p>
                </div>
                {recommendation === 'Buy Now' ? <CheckCircle2 size={32} className="text-green-600"/> : <CheckCircle2 size={32} className="text-brand-orange"/>}
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-600">Projected Savings</p>
                  <p className="text-xs text-gray-400">vs. buying in 3 days</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">${savings.toFixed(2)}</p>
                  <p className={`text-xs font-medium ${priceDiff > 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {priceDiff > 0 ? `Avoid +$${priceDiff.toFixed(2)}/gal hike` : `Wait for -$${Math.abs(priceDiff).toFixed(2)}/gal drop`}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-600">Stockout Risk</p>
                  <p className="text-xs text-gray-400">Based on current burn rate</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                    riskLevel === 'High' ? 'bg-red-100 text-red-700' : 
                    riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
                    'bg-green-100 text-green-700'
                  }`}>
                    {riskLevel}
                  </span>
                  {riskLevel === 'High' && <ShieldAlert size={18} className="text-red-600" />}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-600">Overstocking Risk</p>
                  <p className="text-xs text-gray-400">Based on tank capacity</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                    currentLevel > 80 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {currentLevel > 80 ? 'High' : 'Low'}
                  </span>
                  {currentLevel > 80 && <ShieldAlert size={18} className="text-red-600" />}
                </div>
              </div>
            </div>

            <button className="w-full mt-8 bg-brand-blue hover:bg-brand-darkBlue text-white font-semibold py-3 rounded-lg shadow-md transition-all flex justify-center items-center gap-2">
              <DollarSign size={18} /> Generate Purchase Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};