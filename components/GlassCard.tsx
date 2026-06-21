import React, { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: 'green' | 'cyan' | 'none';
  hoverEffect?: boolean;
}

export default function GlassCard({ 
  children, 
  className = '', 
  glow = 'none', 
  hoverEffect = true 
}: GlassCardProps) {
  
  const glowClasses = {
    green: 'border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.06)] hover:border-emerald-500/35 hover:shadow-[0_0_25px_rgba(16,185,129,0.12)]',
    cyan: 'border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.06)] hover:border-cyan-500/35 hover:shadow-[0_0_25px_rgba(6,182,212,0.12)]',
    none: 'border-white/10 hover:border-white/15'
  };

  return (
    <div 
      className={`
        glass-panel 
        rounded-3xl 
        p-6 
        transition-all 
        duration-300 
        ${glowClasses[glow]}
        ${hoverEffect ? 'hover:-translate-y-1 hover:bg-white/[0.04]' : ''} 
        ${className}
      `}
    >
      {children}
    </div>
  );
}
