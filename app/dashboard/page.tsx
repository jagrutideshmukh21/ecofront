'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import GlassCard from '../../components/GlassCard';
import { useApp } from '../../context/AppContext';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';
import { 
  Flame, Award, TreePine, Smartphone, Car, TrendingDown, CheckSquare, 
  HelpCircle, ArrowRight, Zap, Droplets, Leaf 
} from 'lucide-react';

export default function DashboardPage() {
  const { user, history, challenges } = useApp();

  // 1. Prepare Chart Data from history logs
  const chartData = history && history.length > 0 
    ? [...history].reverse().map(item => ({
        date: new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        emissions: Math.round(item.emissions.total)
      }))
    : [
        { date: 'May 1', emissions: 450 },
        { date: 'May 15', emissions: 410 },
        { date: 'Jun 1', emissions: 360 },
        { date: 'Jun 15', emissions: 280 }
      ];

  const currentResult = history && history.length > 0 ? history[0] : null;
  
  const barData = currentResult 
    ? [
        { name: 'Transport', value: Math.round(currentResult.emissions.transportation), color: '#10b981' },
        { name: 'Energy', value: Math.round(currentResult.emissions.energy), color: '#06b6d4' },
        { name: 'Food', value: Math.round(currentResult.emissions.food), color: '#14b8a6' },
        { name: 'Water', value: Math.round(currentResult.emissions.water), color: '#3b82f6' },
        { name: 'Waste', value: Math.round(currentResult.emissions.waste), color: '#8b5cf6' },
        { name: 'Shopping', value: Math.round(currentResult.emissions.shopping), color: '#f59e0b' }
      ]
    : [
        { name: 'Transport', value: 120, color: '#10b981' },
        { name: 'Energy', value: 90, color: '#06b6d4' },
        { name: 'Food', value: 50, color: '#14b8a6' },
        { name: 'Water', value: 15, color: '#3b82f6' },
        { name: 'Waste', value: 20, color: '#8b5cf6' },
        { name: 'Shopping', value: 15, color: '#f59e0b' }
      ];

  // 2. Calculations for footprint comparisons (CO2 saved vs average)
  // Average monthly footprint is ~1000kg. Let's calculate the savings:
  const baselineMonthly = 600; // standard average reference
  const currentEmissions = user?.monthlyEmissions || 280;
  const savedCo2 = Math.max(0, baselineMonthly - currentEmissions);
  
  // Equivalence equations
  const equivalentTrees = (savedCo2 / 1.8).toFixed(1); // 1.8kg absorbed per tree/month
  const equivalentPhones = (savedCo2 * 122).toFixed(0); // 122 smartphone charges per kg CO2
  const equivalentMiles = (savedCo2 * 2.4).toFixed(0); // 2.4 miles driven per kg CO2

  // 3. XP details
  const levelXPNeeded = user ? user.level * 500 : 500;
  const xpPercentage = user ? (user.xp / levelXPNeeded) * 100 : 0;

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col bg-[#030712]">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-grow space-y-8">
        
        {/* Page title and calculator trigger */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Sustainability <span className="text-gradient">Dashboard</span></h1>
            <p className="text-sm text-gray-400">Real-time footprint logging, carbon statistics, and gamification tracking.</p>
          </div>
          <Link 
            href="/calculator" 
            className="flex items-center space-x-1.5 px-4.5 py-2.5 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-gray-950 font-bold rounded-xl shadow-lg text-sm transition-all"
          >
            <TrendingDown className="w-4 h-4" />
            <span>Recalculate Carbon Footprint</span>
          </Link>
        </div>

        {/* METRICS ROW */}
        {user && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <GlassCard hoverEffect={false} className="p-5 flex items-center justify-between" glow="green">
              <div>
                <p className="text-xxs font-bold text-gray-400 uppercase">Monthly Footprint</p>
                <p className="text-2xl font-black text-white mt-1">
                  {user.monthlyEmissions} <span className="text-xs font-bold text-gray-400">kg CO₂</span>
                </p>
                <span className="text-xxs text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full mt-2 inline-block">
                  Target: {user.targetEmissions}kg
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-emerald-400" />
              </div>
            </GlassCard>

            <GlassCard hoverEffect={false} className="p-5 flex items-center justify-between" glow="cyan">
              <div>
                <p className="text-xxs font-bold text-gray-400 uppercase">Sustainability Score</p>
                <div className="flex items-baseline space-x-1.5 mt-1">
                  <span className="text-3xl font-black text-white">{user.carbonScore}</span>
                  <span className="text-xs font-bold text-gray-400">/100</span>
                </div>
                <span className="text-xxs text-cyan-400 font-semibold bg-cyan-500/10 px-2 py-0.5 rounded-full mt-2 inline-block">
                  Excellent Rating
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <Award className="w-6 h-6 text-cyan-400" />
              </div>
            </GlassCard>

            <GlassCard hoverEffect={false} className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xxs font-bold text-gray-400 uppercase">Daily Streak</p>
                <div className="flex items-center space-x-1 mt-1">
                  <Flame className="w-6 h-6 text-amber-500 fill-amber-500 animate-pulse" />
                  <span className="text-2xl font-black text-white">{user.streak} Days</span>
                </div>
                <span className="text-xxs text-gray-500 mt-2 block font-semibold">
                  Multiplier: {(1 + user.streak * 0.05).toFixed(2)}x XP
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center">
                <Flame className="w-6 h-6 text-amber-500" />
              </div>
            </GlassCard>

            <GlassCard hoverEffect={false} className="p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xxs font-bold text-gray-400 uppercase">XP Level {user.level}</p>
                  <p className="text-2xl font-black text-white mt-1">
                    {user.xp} <span className="text-xs font-bold text-gray-500">/ {levelXPNeeded} XP</span>
                  </p>
                </div>
                <span className="text-xxs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  {user.badges.length} Badges
                </span>
              </div>
              {/* Progress bar */}
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mt-4">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500" 
                  style={{ width: `${xpPercentage}%` }}
                />
              </div>
            </GlassCard>
          </div>
        )}

        {/* CHARTS CONTAINER */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Carbon Trend (Area Chart) */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Zap className="w-4.5 h-4.5 text-emerald-400" />
              <span>Footprint Tracking (Monthly Trend)</span>
            </h3>
            
            <GlassCard hoverEffect={false} className="p-4 md:p-6">
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="date" 
                      stroke="#4b5563" 
                      fontSize={11} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="#4b5563" 
                      fontSize={11} 
                      tickLine={false} 
                      axisLine={false} 
                      unit=" kg"
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                      labelStyle={{ color: '#9ca3af', fontWeight: 'bold' }}
                      itemStyle={{ color: '#10b981' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="emissions" 
                      stroke="#10b981" 
                      strokeWidth={2.5}
                      fillOpacity={1} 
                      fill="url(#colorEmissions)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>

          {/* Source Breakdown (Bar Chart) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <HelpCircle className="w-4.5 h-4.5 text-cyan-400" />
              <span>Emissions Distribution</span>
            </h3>
            
            <GlassCard hoverEffect={false} className="p-4 md:p-6">
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} layout="vertical" margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                    <XAxis type="number" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={12}>
                      {barData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* CO2 SAVINGS COMPARISON BOX */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Your Environmental Impact This Month</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <GlassCard hoverEffect className="p-5 flex items-start space-x-4">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                <TreePine className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-gray-300">Forest Sequestration</h4>
                <p className="text-2xl font-black text-white">{equivalentTrees} Trees</p>
                <p className="text-xs text-gray-500">Your carbon savings are equivalent to the monthly carbon absorption capacity of {equivalentTrees} mature pine trees.</p>
              </div>
            </GlassCard>

            <GlassCard hoverEffect className="p-5 flex items-start space-x-4">
              <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl">
                <Smartphone className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-gray-300">Saves Smart Charges</h4>
                <p className="text-2xl font-black text-white">{equivalentPhones} Charges</p>
                <p className="text-xs text-gray-500">Equivalent to the energy required to charge a smartphone {equivalentPhones} times over from empty.</p>
              </div>
            </GlassCard>

            <GlassCard hoverEffect className="p-5 flex items-start space-x-4">
              <div className="p-3 bg-teal-500/10 border border-teal-500/20 rounded-2xl">
                <Car className="w-6 h-6 text-teal-400" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-gray-300">Saved Passenger Travel</h4>
                <p className="text-2xl font-black text-white">{equivalentMiles} Miles</p>
                <p className="text-xs text-gray-500">Matches the emissions saved by preventing a passenger car from driving {equivalentMiles} miles on the highway.</p>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* SIDE BAR SHORTCUT CHECKS (CHALLENGES & BADGES) */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Active Missions Card */}
          <GlassCard className="p-6 space-y-4" hoverEffect={false}>
            <div className="flex justify-between items-center pb-3 border-b border-white/5">
              <h3 className="font-extrabold text-base text-white flex items-center space-x-2">
                <CheckSquare className="w-5 h-5 text-emerald-400" />
                <span>Quick Eco Missions</span>
              </h3>
              <Link href="/challenges" className="text-xs font-bold text-emerald-400 flex items-center hover:underline">
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
              </Link>
            </div>
            
            <div className="space-y-3">
              {challenges && challenges.slice(0, 3).map((c) => (
                <div key={c.id} className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-2xl text-xs">
                  <div>
                    <p className="font-bold text-gray-200">{c.title}</p>
                    <p className="text-xxs text-gray-500 mt-0.5">{c.description}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-xl text-xxs font-bold ${
                    c.completed 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-white/5 text-gray-400'
                  }`}>
                    {c.completed ? 'Completed' : `+${c.xp} XP`}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Badges Earned Card */}
          {user && (
            <GlassCard className="p-6 space-y-4" hoverEffect={false}>
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <h3 className="font-extrabold text-base text-white flex items-center space-x-2">
                  <Award className="w-5 h-5 text-cyan-400" />
                  <span>Recent Accomplishments</span>
                </h3>
                <Link href="/profile" className="text-xs font-bold text-cyan-400 flex items-center hover:underline">
                  <span>View badges</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                </Link>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {user.badges && user.badges.length > 0 ? (
                  user.badges.slice(-4).map((badge, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center space-x-1.5 px-3 py-2 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 border border-emerald-500/10 rounded-2xl text-xxs font-bold text-emerald-300"
                    >
                      <Award className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{badge}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500 italic py-4">No achievements unlocked yet. Fill out the calculator or complete a challenge to earn your first badge!</p>
                )}
              </div>
            </GlassCard>
          )}
        </div>

      </main>
    </div>
  );
}
