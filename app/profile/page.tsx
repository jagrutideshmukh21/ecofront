'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import GlassCard from '../../components/GlassCard';
import { useApp } from '../../context/AppContext';
import { Award, Compass, CompassIcon, ArrowRight, Route, HelpCircle, RefreshCw, Milestone, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ProfilePage() {
  const { user, resetUserStats } = useApp();
  const [miles, setMiles] = useState('200');
  const [resetting, setResetting] = useState(false);

  // Predefined badges list in EcoTrack AI
  const allBadges = [
    { name: 'Eco Starter', desc: 'Initialize your sustainable dashboard account', category: 'Account' },
    { name: 'Carbon Conscious', desc: 'Submit your first full Carbon Footprint questionnaire', category: 'Calculator' },
    { name: 'Transit Hero', desc: 'Complete a transportation commuting mission', category: 'Transit' },
    { name: 'Recycling Champ', desc: 'Verify plastic sorting with a bin QR scan code', category: 'Waste' },
    { name: 'Commute Champion', desc: 'Verify train ticket commuting with a QR scan code', category: 'Transit' },
    { name: 'Zero Waste Hero', desc: 'Verify reusable mug usage with a QR scan code', category: 'Waste' },
    { name: 'Carbon Offseter', desc: 'Purchase a carbon offset project in the marketplace', category: 'Marketplace' },
    { name: 'Level 3 Graduate', desc: 'Accumulate enough XP to cross the Level 3 threshold', category: 'Level' },
    { name: 'Level 5 Graduate', desc: 'Accumulate enough XP to cross the Level 5 threshold', category: 'Level' }
  ];

  // Travel Optimization Calculator
  const travelModes = [
    { name: 'Electric Train', factor: 0.05, desc: 'Eco transit matching regional grids', color: 'bg-emerald-500' },
    { name: 'Electric Vehicle (EV)', factor: 0.12, desc: 'Standard EV matching average grids', color: 'bg-teal-500' },
    { name: 'Hybrid Car', factor: 0.24, desc: 'Highly efficient fuel hybrid', color: 'bg-cyan-500' },
    { name: 'Gas Sedan (SUV)', factor: 0.40, desc: 'Standard fossil fuel vehicle', color: 'bg-amber-500' },
    { name: 'Commuter Flight', factor: 0.72, desc: 'Short range commercial plane flight', color: 'bg-rose-500' }
  ];

  const parsedMiles = parseFloat(miles) || 0;

  const handleReset = async () => {
    setResetting(true);
    try {
      await resetUserStats();
      confetti({
        particleCount: 50,
        spread: 40,
        colors: ['#ef4444', '#f59e0b']
      });
    } catch (e) {
      console.error(e);
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col bg-[#030712]">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-grow grid lg:grid-cols-12 gap-8">
        
        {/* Left Column (Badges Showcase & Reset Stats) */}
        <div className="lg:col-span-7 space-y-8">
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <h1 className="text-3xl font-extrabold text-white">Profile & <span className="text-gradient">Achievements</span></h1>
              <p className="text-sm text-gray-400">Review your unlocked milestone badges and environmental rankings.</p>
            </div>
            
            <button
              onClick={handleReset}
              disabled={resetting}
              className="px-3.5 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold border border-rose-500/20 text-xs rounded-xl flex items-center space-x-1.5 transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${resetting ? 'animate-spin' : ''}`} />
              <span>Reset Profile Stats</span>
            </button>
          </div>

          {/* Badges Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-300">Milestone Collectible Badges</h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {allBadges.map((badge, idx) => {
                const isUnlocked = user?.badges.includes(badge.name);
                return (
                  <GlassCard 
                    key={idx}
                    hoverEffect={isUnlocked}
                    className={`p-4 flex items-start space-x-4 border transition-all ${
                      isUnlocked 
                        ? 'border-emerald-500/20 bg-emerald-500/5 shadow-[0_0_15px_rgba(16,185,129,0.04)]' 
                        : 'border-white/5 bg-white/[0.01] opacity-40'
                    }`}
                  >
                    <div className={`p-3 rounded-2xl border shrink-0 ${
                      isUnlocked 
                        ? 'bg-emerald-500/10 border-emerald-400 text-emerald-400' 
                        : 'bg-white/5 border-white/5 text-gray-500'
                    }`}>
                      <Award className="w-6 h-6" />
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5">
                        <h4 className="font-extrabold text-xs text-white">{badge.name}</h4>
                        {isUnlocked && <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <p className="text-xxs text-gray-400 leading-relaxed">{badge.desc}</p>
                      <span className="text-xxs text-gray-600 block mt-1 font-bold">Category: {badge.category}</span>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (Advanced Travel Route Optimizer Module) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-300 flex items-center space-x-2">
              <Route className="w-5 h-5 text-cyan-400" />
              <span>Smart Travel Optimizer</span>
            </h3>

            <GlassCard hoverEffect={false} className="p-6 space-y-6 border-glow" glow="cyan">
              <div className="space-y-2">
                <h4 className="font-bold text-sm text-white">Commute Route comparison</h4>
                <p className="text-xs text-gray-400">Calculate carbon output across travel choices to choose the greenest path.</p>
              </div>

              {/* Distance Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-300">Trip Distance (Miles)</label>
                <input
                  type="number"
                  value={miles}
                  onChange={(e) => setMiles(e.target.value)}
                  className="w-full p-3 glass-input text-xs"
                  placeholder="e.g. 200"
                />
              </div>

              {/* Results bars */}
              <div className="space-y-4">
                <span className="text-xxs font-bold text-gray-500 uppercase block">CO₂ Emissions Comparison (kg):</span>
                
                <div className="space-y-3">
                  {travelModes.map((mode, idx) => {
                    const co2Value = parsedMiles * mode.factor;
                    // Max baseline represents flight factor
                    const maxBaseline = parsedMiles * 0.72 || 1;
                    const widthPercentage = Math.max(2, (co2Value / maxBaseline) * 100);
                    
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-xxs font-bold text-gray-300">
                          <span>{mode.name}</span>
                          <span>{co2Value.toFixed(1)} kg CO₂</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex-grow h-2.5 bg-white/5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${mode.color} transition-all duration-500`}
                              style={{ width: `${widthPercentage}%` }}
                            />
                          </div>
                          {idx === 0 && (
                            <span className="text-xxs text-emerald-400 font-extrabold shrink-0 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded-md">
                              Greenest
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recommendation summary details */}
              <div className="p-3 bg-white/5 border border-white/5 rounded-2xl text-xxs text-gray-400 leading-relaxed space-y-1">
                <p className="font-bold text-gray-300">💡 Optimization Recommendation:</p>
                <p>
                  Traveling {parsedMiles} miles by **Electric Train** instead of a **Commuter Flight** saves approx **{((parsedMiles * 0.72) - (parsedMiles * 0.05)).toFixed(0)} kg CO₂** (a 93% footprint reduction!). If train is unavailable, EV commuting is the next best choice.
                </p>
              </div>
            </GlassCard>
          </div>
        </div>

      </main>
    </div>
  );
}
