'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '../context/AppContext';
import { Leaf, Flame, Sun, Moon, Menu, X, Award, BarChart3, Calculator, Trophy, Users, MessageSquare, ShoppingBag, FileText, User } from 'lucide-react';

export default function Navbar() {
  const { user, darkMode, toggleTheme, apiConnected } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: BarChart3 },
    { name: 'Calculator', path: '/calculator', icon: Calculator },
    { name: 'Challenges', path: '/challenges', icon: Trophy },
    { name: 'AI Coach', path: '/ai-assistant', icon: MessageSquare },
    { name: 'Community', path: '/community', icon: Users },
    { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
    { name: 'Reports', path: '/reports', icon: FileText },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-b border-white/10 py-3 px-4 md:px-8 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="p-2 bg-emerald-500/20 border border-emerald-500/30 rounded-xl group-hover:bg-emerald-500/30 transition-all">
            <Leaf className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            EcoTrack AI
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* User Stats & Utilities */}
        <div className="hidden md:flex items-center space-x-4">
          {/* API Connection Indicator */}
          <div 
            title={apiConnected ? 'Connected to local Express server' : 'Running in browser-only simulation mode'}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
              apiConnected 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${apiConnected ? 'bg-emerald-400 animate-ping' : 'bg-amber-400 animate-pulse'}`} />
            <span>{apiConnected ? 'Live Server' : 'Simulator'}</span>
          </div>

          {/* User Metrics */}
          {user && (
            <div className="flex items-center space-x-3 bg-white/5 border border-white/5 px-3 py-1.5 rounded-2xl">
              {/* Streak */}
              <div className="flex items-center space-x-1 text-amber-400" title="Active Daily Streak">
                <Flame className="w-4 h-4 fill-amber-400 animate-pulse" />
                <span className="text-xs font-bold">{user.streak}d</span>
              </div>
              
              <div className="h-4 w-px bg-white/10" />

              {/* Level & XP */}
              <div className="flex flex-col items-end">
                <span className="text-xs font-semibold text-gray-300">Level {user.level}</span>
                <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden mt-0.5">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500" 
                    style={{ width: `${(user.xp / (user.level * 500)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-gray-400 hover:text-gray-200 transition-all"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
          </button>
        </div>

        {/* Mobile menu and theme buttons */}
        <div className="flex items-center space-x-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-white/5 border border-white/5 text-gray-400"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-gray-200 transition-all"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-white/10 flex flex-col space-y-2 pb-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive(item.path)
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
          
          {user && (
            <div className="border-t border-white/10 pt-3 mt-1 flex items-center justify-between px-4">
              <div className="flex items-center space-x-2">
                <Flame className="w-5 h-5 text-amber-400 fill-amber-400" />
                <span className="text-sm font-bold text-gray-300">{user.streak} Day Streak</span>
              </div>
              <span className="text-sm font-bold bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-xl border border-emerald-500/20">
                Lv. {user.level} ({Math.round((user.xp / (user.level * 500)) * 100)}%)
              </span>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
