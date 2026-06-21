'use client';

import React from 'react';

export default function EarthVisualizer() {
  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto flex items-center justify-center select-none pointer-events-none">
      
      {/* Outer Atmosphere Glow */}
      <div className="absolute inset-0 bg-emerald-500/10 rounded-full filter blur-3xl animate-pulse-slow" />
      <div className="absolute inset-6 bg-cyan-500/5 rounded-full filter blur-2xl animate-pulse" />

      {/* Orbiting Satellite Rings */}
      <svg className="absolute w-full h-full animate-[spin_32s_linear_infinite]" viewBox="0 0 400 400">
        <ellipse 
          cx="200" cy="200" rx="180" ry="60" 
          fill="none" stroke="url(#cyan-grad)" strokeWidth="1" 
          strokeDasharray="5,15" className="opacity-40"
        />
        <circle cx="20" cy="200" r="4" fill="#06b6d4" className="shadow-lg animate-ping" />
      </svg>

      <svg className="absolute w-full h-full animate-[spin_24s_linear_infinite_reverse]" viewBox="0 0 400 400">
        <ellipse 
          cx="200" cy="200" rx="70" ry="170" 
          fill="none" stroke="url(#emerald-grad)" strokeWidth="1" 
          strokeDasharray="10,8" className="opacity-30"
        />
        <circle cx="200" cy="30" r="3" fill="#10b981" />
      </svg>

      {/* Globe Container */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border border-white/10 bg-[#070e20]/40 overflow-hidden shadow-[inset_0_0_50px_rgba(16,185,129,0.3),0_0_30px_rgba(6,182,212,0.15)] flex items-center justify-center">
        
        {/* Longitudinal Lines (Grids) */}
        <div className="absolute inset-0 border border-white/5 rounded-full flex items-center justify-center">
          <div className="w-1/2 h-full border-l border-r border-dashed border-white/10 animate-[spin_10s_linear_infinite]" />
          <div className="w-full h-1/2 border-t border-b border-dashed border-white/10" />
        </div>

        {/* Floating continent silhouettes & glowing hub dots rotating */}
        <svg className="absolute w-full h-full animate-[spin_40s_linear_infinite]" viewBox="0 0 320 320">
          <defs>
            <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="1" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <linearGradient id="emerald-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#14b8a6" />
            </linearGradient>
          </defs>

          {/* Simulated Continents (Vector Paths) */}
          <path 
            d="M 60,120 Q 90,80 130,110 T 190,140 T 260,110 T 280,180 T 220,220 T 150,200 T 90,230 Z" 
            fill="none" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="2.5" 
            className="opacity-70"
          />
          <path 
            d="M 120,40 Q 150,70 170,40 T 200,60 T 180,90 Z" 
            fill="none" stroke="rgba(6, 182, 212, 0.15)" strokeWidth="2" 
            className="opacity-60"
          />
          
          {/* Glowing Hub Nodes */}
          <g>
            {/* North America Hub */}
            <circle cx="100" cy="110" r="5" fill="#10b981" className="animate-ping" />
            <circle cx="100" cy="110" r="3.5" fill="#10b981" />
            {/* Europe Hub */}
            <circle cx="180" cy="80" r="4.5" fill="#06b6d4" />
            {/* Asia Hub */}
            <circle cx="240" cy="130" r="5.5" fill="#10b981" />
            <circle cx="240" cy="130" r="3" fill="#10b981" />
            {/* Amazon Hub */}
            <circle cx="130" cy="200" r="5" fill="#06b6d4" />
            <circle cx="130" cy="200" r="3.5" fill="#06b6d4" />
            {/* Africa Hub */}
            <circle cx="190" cy="170" r="4" fill="#10b981" />
          </g>

          {/* Connecting Laser Nodes */}
          <line x1="100" y1="110" x2="180" y2="80" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="1" strokeDasharray="4,4" />
          <line x1="180" y1="80" x2="240" y2="130" stroke="rgba(6, 182, 212, 0.25)" strokeWidth="1" strokeDasharray="4,4" />
          <line x1="130" y1="200" x2="190" y2="170" stroke="rgba(6, 182, 212, 0.25)" strokeWidth="1" strokeDasharray="4,4" />
          <line x1="190" y1="170" x2="180" y2="80" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="1" strokeDasharray="4,4" />
        </svg>

        {/* Overlay Grid lines */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(16,185,129,0.1),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.15),transparent_70%)]" />
      </div>

      {/* Atmospheric Orbit Ring */}
      <div className="absolute w-80 h-80 md:w-96 md:h-96 rounded-full border border-white/5 animate-[spin_50s_linear_infinite]" />
    </div>
  );
}
