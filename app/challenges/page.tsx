'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import GlassCard from '../../components/GlassCard';
import { useApp } from '../../context/AppContext';
import { Trophy, QrCode, Sparkles, CheckCircle2, AlertCircle, Award, ShieldAlert, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ChallengesPage() {
  const { user, challenges, completeChallenge, claimQR } = useApp();
  const [qrInput, setQrInput] = useState('');
  const [scanMessage, setScanMessage] = useState({ type: '', text: '' });
  const [loadingCode, setLoadingCode] = useState(false);

  // Complete a challenge and run confetti
  const handleComplete = async (id: string) => {
    const success = await completeChallenge(id);
    if (success) {
      // Trigger canvas-confetti fireworks
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#10b981', '#06b6d4', '#34d399', '#22d3ee']
      });
    }
  };

  // Claim a QR code
  const handleQRClaim = async (code: string) => {
    setLoadingCode(true);
    setScanMessage({ type: '', text: '' });
    try {
      const res = await claimQR(code);
      if (res.success) {
        setScanMessage({ type: 'success', text: res.message });
        setQrInput('');
        confetti({
          particleCount: 200,
          spread: 100,
          origin: { y: 0.5 },
          colors: ['#10b981', '#ffffff', '#059669']
        });
      } else {
        setScanMessage({ type: 'error', text: res.message });
      }
    } catch (err) {
      setScanMessage({ type: 'error', text: 'Error claiming code.' });
    } finally {
      setLoadingCode(false);
    }
  };

  // Mock Leaderboard (re-calculated to put active user at correct position based on levels/XP)
  const mockLeaderboard = [
    { rank: 1, name: 'EcoQueen_Sophia', level: 9, xp: 4200, isSelf: false },
    { rank: 2, name: 'SolarPioneer', level: 6, xp: 2100, isSelf: false },
    { rank: 3, name: 'ZeroWasteJack', level: 5, xp: 1800, isSelf: false },
    // Slot for current user
    { 
      rank: 4, 
      name: user?.username || 'EcoWarrior', 
      level: user?.level || 2, 
      xp: user?.xp || 450, 
      isSelf: true 
    },
    { rank: 5, name: 'UrbanGardener', level: 2, xp: 120, isSelf: false }
  ].sort((a, b) => {
    if (a.level !== b.level) return b.level - a.level;
    return b.xp - a.xp;
  }).map((item, index) => ({
    ...item,
    rank: index + 1
  }));

  const qrQuickCodes = [
    { label: 'Green Metro Ride', code: 'METRO_GREEN', xp: '250' },
    { label: 'Smart Sort Recycle Bin', code: 'RECYCLE_BIN_4', xp: '150' },
    { label: 'Reusable Mug Return', code: 'CUP_RETURN_OK', xp: '100' }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col bg-[#030712]">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-grow grid lg:grid-cols-12 gap-8">
        
        {/* Left Column (Challenges list & QR Simulator) */}
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-white flex items-center space-x-2">
              <Trophy className="w-8 h-8 text-emerald-400" />
              <span>Eco Challenges & missions</span>
            </h1>
            <p className="text-sm text-gray-400">Complete routine missions to claim XP and advance your Eco Level.</p>
          </div>

          {/* Challenges List */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-300">Daily Missions</h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {challenges && challenges.map((c) => (
                <GlassCard 
                  key={c.id} 
                  hoverEffect={!c.completed}
                  className={`p-5 flex flex-col justify-between h-full border ${
                    c.completed 
                      ? 'border-emerald-500/20 bg-emerald-500/5' 
                      : 'border-white/10'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-xxs font-bold text-gray-400 bg-white/5 px-2 py-0.5 rounded-full">{c.category}</span>
                      <span className={`text-xxs font-bold px-2 py-0.5 rounded-full ${
                        c.completed ? 'text-emerald-400 bg-emerald-500/10' : 'text-cyan-400 bg-cyan-500/10'
                      }`}>
                        {c.completed ? 'Success' : `+${c.xp} XP`}
                      </span>
                    </div>
                    <h4 className="font-extrabold text-sm text-white">{c.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{c.description}</p>
                  </div>

                  <div className="pt-4 mt-auto">
                    {c.completed ? (
                      <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-bold">
                        <CheckCircle2 className="w-4.5 h-4.5" />
                        <span>Completed & Awarded</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleComplete(c.id)}
                        className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-gray-950 text-xs font-bold rounded-xl shadow-md transition-all"
                      >
                        Complete Mission
                      </button>
                    )}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* QR Code Scanner Simulation */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-300">QR Rewards Terminal</h3>
            
            <GlassCard hoverEffect={false} className="p-6 grid md:grid-cols-12 gap-6 items-center">
              {/* Virtual Scanner Viewfinder */}
              <div className="md:col-span-5 relative w-full aspect-square md:h-44 md:w-auto bg-[#070d1a] border border-white/10 rounded-2xl flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
                <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
                <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-emerald-400" />
                
                {/* Blinking scanning laser */}
                <div className="absolute left-0 right-0 h-0.5 bg-emerald-400 opacity-60 animate-[bounce_2.5s_infinite]" />
                
                <QrCode className="w-12 h-12 text-gray-500" />
                <span className="text-xxs font-bold text-gray-600 mt-2 tracking-wider">CAMERA ACTIVE</span>
              </div>

              {/* Scan Inputs & Predefined triggers */}
              <div className="md:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <h4 className="font-extrabold text-sm text-white">Simulate QR Scan</h4>
                  <p className="text-xs text-gray-400">Scan QR tags located on green transit tickets, eco bins, or mugs.</p>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={qrInput}
                    onChange={(e) => setQrInput(e.target.value)}
                    placeholder="Enter QR Code (e.g. METRO_GREEN)"
                    className="flex-grow p-3 text-xs glass-input font-mono"
                  />
                  <button
                    onClick={() => handleQRClaim(qrInput)}
                    disabled={loadingCode}
                    className="px-4 bg-emerald-500 hover:bg-emerald-600 active:scale-95 disabled:opacity-50 text-gray-950 font-bold rounded-xl text-xs flex items-center justify-center transition-all"
                  >
                    Scan
                  </button>
                </div>

                {/* Message logs */}
                {scanMessage.text && (
                  <div className={`p-3 rounded-xl text-xs font-semibold flex items-center space-x-2 border ${
                    scanMessage.type === 'success' 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  }`}>
                    {scanMessage.type === 'success' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                    <span>{scanMessage.text}</span>
                  </div>
                )}

                {/* Quick Simulation Triggers */}
                <div className="space-y-2 pt-1 border-t border-white/5">
                  <span className="text-xxs font-bold text-gray-500 block uppercase">Quick Simulation Codes:</span>
                  <div className="flex flex-wrap gap-2">
                    {qrQuickCodes.map((item) => (
                      <button
                        key={item.code}
                        onClick={() => handleQRClaim(item.code)}
                        className="px-3 py-1.5 bg-white/5 border border-white/5 hover:bg-white/10 rounded-xl text-xxs font-bold text-gray-300 hover:text-white flex items-center space-x-1 transition-all"
                      >
                        <span>{item.label}</span>
                        <span className="text-cyan-400 font-bold text-xxs">+{item.xp} XP</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Right Column (Leaderboards & Streaks) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Leaderboard Card */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-300">Global Standings</h3>
            
            <GlassCard hoverEffect={false} className="p-4 space-y-4">
              <div className="space-y-2">
                {mockLeaderboard.map((item, idx) => {
                  return (
                    <div 
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded-2xl border text-xs transition-all ${
                        item.isSelf 
                          ? 'bg-emerald-500/10 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
                          : 'bg-white/5 border-white/5'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`font-black w-5 text-center ${
                          item.rank === 1 ? 'text-amber-400' : item.rank === 2 ? 'text-slate-400' : item.rank === 3 ? 'text-amber-600' : 'text-gray-500'
                        }`}>
                          #{item.rank}
                        </span>
                        <div>
                          <p className={`font-bold ${item.isSelf ? 'text-emerald-400' : 'text-gray-200'}`}>
                            {item.name} {item.isSelf && '(You)'}
                          </p>
                          <p className="text-xxs text-gray-500">Level {item.level}</p>
                        </div>
                      </div>
                      <span className="font-extrabold text-gray-300">{item.xp} XP</span>
                    </div>
                  );
                })}
              </div>
              
              <div className="text-center pt-2">
                <span className="text-xxs text-gray-500 font-semibold">Updates every 24 hours. Climb with daily completed goals.</span>
              </div>
            </GlassCard>
          </div>

          {/* Streak multipliers rules */}
          <GlassCard hoverEffect={false} className="p-5 space-y-3">
            <h4 className="font-bold text-sm text-white flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Streak Multiplier Rules</span>
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Maintain your daily streak to receive multipliers on all earned XP!
            </p>
            <div className="space-y-1.5 pt-2 text-xxs font-bold text-gray-400">
              <div className="flex justify-between py-1 border-b border-white/5">
                <span>1-2 Day Streak</span>
                <span className="text-gray-300">1.0x (Standard)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span>3-5 Day Streak</span>
                <span className="text-amber-400">1.10x XP Boost</span>
              </div>
              <div className="flex justify-between py-1">
                <span>7+ Day Streak</span>
                <span className="text-emerald-400">1.35x XP Boost + "7-Day" Badge</span>
              </div>
            </div>
          </GlassCard>
        </div>

      </main>
    </div>
  );
}
