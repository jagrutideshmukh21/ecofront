'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import GlassCard from '../../components/GlassCard';
import { useApp } from '../../context/AppContext';
import { ShoppingBag, Sparkles, CheckCircle2, AlertCircle, History, ShieldAlert, Leaf } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function MarketplacePage() {
  const { user, transactions, buyOffset } = useApp();
  const [purchaseMessage, setPurchaseMessage] = useState({ type: '', text: '' });
  const [buying, setBuying] = useState<string | null>(null);

  const projects = [
    { id: 'proj_amazon', name: 'Amazon Rainforest Protection', cost: 800, offset: 100, desc: 'Prevents deforestation in vulnerable regions of Peru and Brazil, conserving biodiverse environments.', location: 'South America' },
    { id: 'proj_wind', name: 'Clean Wind Power Generation', cost: 1500, offset: 220, desc: 'Replaces fossil fuels by funding electric wind turbines across rural grids in India.', location: 'India' },
    { id: 'proj_cook', name: 'Clean Cookstove Distribution', cost: 2200, offset: 350, desc: 'Distributes fuel-efficient stoves to households in Kenya, lowering timber use and lung smoke.', location: 'East Africa' },
    { id: 'proj_methane', name: 'Landfill Methane Capture', cost: 3000, offset: 500, desc: 'Captures methane emissions from decomposition and transforms them into electricity.', location: 'United States' }
  ];

  const handlePurchase = async (project: typeof projects[0]) => {
    setBuying(project.id);
    setPurchaseMessage({ type: '', text: '' });
    try {
      const res = await buyOffset({
        name: project.name,
        cost: project.cost,
        offset: project.offset
      });

      if (res.success) {
        setPurchaseMessage({ type: 'success', text: res.message });
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#06b6d4', '#10b981', '#ffffff']
        });
      } else {
        setPurchaseMessage({ type: 'error', text: res.message });
      }
    } catch (err) {
      setPurchaseMessage({ type: 'error', text: 'Connection failed.' });
    } finally {
      setBuying(null);
    }
  };

  // Total offset calculation
  const totalOffsetKg = transactions ? transactions.reduce((acc, tx) => acc + tx.offsetKg, 0) : 100;

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col bg-[#030712]">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-grow grid lg:grid-cols-12 gap-8">
        
        {/* Left Column (Projects Catalog & Status) */}
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-white flex items-center space-x-2">
              <ShoppingBag className="w-8 h-8 text-emerald-400" />
              <span>Offset Marketplace</span>
            </h1>
            <p className="text-sm text-gray-400">Trade your earned gameplay XP to fund verified global carbon neutralization projects.</p>
          </div>

          {/* Feedback message banner */}
          {purchaseMessage.text && (
            <div className={`p-4 rounded-2xl border text-sm font-semibold flex items-center space-x-3 transition-all ${
              purchaseMessage.type === 'success' 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                : 'bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]'
            }`}>
              {purchaseMessage.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
              <span>{purchaseMessage.text}</span>
            </div>
          )}

          {/* Projects Catalog Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => {
              const canAfford = user ? user.xp >= project.cost : false;
              return (
                <GlassCard 
                  key={project.id} 
                  hoverEffect={canAfford}
                  className={`p-6 flex flex-col justify-between border ${
                    canAfford 
                      ? 'border-emerald-500/20 hover:border-emerald-500/35' 
                      : 'border-white/5 opacity-80'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="text-xxs font-bold text-gray-500 bg-white/5 px-2.5 py-0.5 rounded-full">{project.location}</span>
                      <span className="text-xxs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                        {project.offset} kg CO₂ Neutralized
                      </span>
                    </div>

                    <h3 className="font-extrabold text-sm text-white">{project.name}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{project.desc}</p>
                  </div>

                  <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between">
                    <div>
                      <p className="text-xxs text-gray-500 font-bold uppercase">Price</p>
                      <p className="text-sm font-black text-white">{project.cost} XP</p>
                    </div>

                    <button
                      onClick={() => handlePurchase(project)}
                      disabled={buying !== null}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                        canAfford 
                          ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 hover:opacity-95 active:scale-95 text-gray-950' 
                          : 'bg-white/5 text-gray-500 border border-white/5 cursor-not-allowed'
                      }`}
                    >
                      {buying === project.id ? 'Purchasing...' : 'Redeem Offset'}
                    </button>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Right Column (Impact counters & Transactions history) */}
        <div className="lg:col-span-4 space-y-6">
          {/* User Points Check */}
          {user && (
            <GlassCard hoverEffect={false} className="p-5 flex items-center justify-between" glow="cyan">
              <div>
                <p className="text-xxs font-bold text-gray-400 uppercase">Your Balance</p>
                <p className="text-2xl font-black text-white mt-0.5">{user.xp} XP</p>
                <span className="text-xxs text-gray-500 block mt-1 font-semibold">Spendable buffer in Level {user.level}</span>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400" />
              </div>
            </GlassCard>
          )}

          {/* Neutralized footprint Summary */}
          <GlassCard hoverEffect={false} className="p-5 flex items-center space-x-4 bg-emerald-950/10 border-emerald-500/20">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
              <Leaf className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <p className="text-xxs font-bold text-gray-400 uppercase">Impact Neutralized</p>
              <p className="text-2xl font-black text-white mt-0.5">{totalOffsetKg} kg CO₂</p>
              <p className="text-xxs text-emerald-400 font-semibold mt-1">Verified Environmental Credits</p>
            </div>
          </GlassCard>

          {/* Transactions Log feed */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-300 flex items-center space-x-1.5">
              <History className="w-4 h-4 text-gray-400" />
              <span>Purchase History</span>
            </h3>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {transactions && transactions.length > 0 ? (
                transactions.map((tx) => (
                  <div key={tx.id} className="p-3 bg-white/5 border border-white/5 rounded-2xl text-xxs flex justify-between items-center">
                    <div>
                      <p className="font-bold text-gray-200">{tx.projectName}</p>
                      <p className="text-gray-500 mt-0.5">{new Date(tx.timestamp).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-400">-{tx.costXP} XP</p>
                      <p className="text-gray-500 mt-0.5">+{tx.offsetKg}kg</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-500 italic py-6 text-center border border-dashed border-white/5 rounded-2xl">No transaction records found.</p>
              )}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
