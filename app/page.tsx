'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import GlassCard from '../components/GlassCard';
import EarthVisualizer from '../components/EarthVisualizer';
import { Leaf, Shield, Sparkles, BarChart3, Users, Trophy, Compass, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';

export default function LandingPage() {
  const stats = [
    { value: '1,420,580 kg', label: 'CO₂ Emissions Offset', color: 'text-emerald-400' },
    { value: '45,280', label: 'Active Eco-Warriors', color: 'text-cyan-400' },
    { value: '184,000+', label: 'Challenges Completed', color: 'text-teal-400' },
    { value: '28.4%', label: 'Average Footprint Reduction', color: 'text-emerald-400' }
  ];

  const features = [
    {
      icon: Compass,
      title: 'AI Carbon Calculator',
      description: 'Input your energy, transit, and diet habits. Receive an instant CO₂ baseline alongside a customized 12-month reduction roadmap.',
      link: '/calculator'
    },
    {
      icon: Sparkles,
      title: 'AI Coach & Recommendations',
      description: 'Interact with EcoBuddy, your virtual carbon coach. Receive daily missions, eco-habits, and real-time weather-based advice.',
      link: '/ai-assistant'
    },
    {
      icon: BarChart3,
      title: 'Interactive Analytics',
      description: 'Analyze your weekly progress through glowing charts. Compare carbon source distributions and track your reduction trends.',
      link: '/dashboard'
    },
    {
      icon: Trophy,
      title: 'Gamified Eco Rewards',
      description: 'Earn Experience Points (XP), streak multipliers, and unlock premium collectible badges. Exchange XP for virtual offsets.',
      link: '/challenges'
    },
    {
      icon: Users,
      title: 'Community Impact Feed',
      description: 'Post your achievements, comment on friends activities, participate in team goals, and climb the local leaderboards.',
      link: '/community'
    },
    {
      icon: Shield,
      title: 'Offset Marketplace',
      description: 'Fund verified global sustainability projects (reforestation, clean wind energy) directly using your earned gaming XP points.',
      link: '/marketplace'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Jenkins',
      role: 'Environmental Consultant',
      quote: 'EcoTrack AI completely transformed my daily routine. The gamified missions made lowering my carbon emissions feel like playing a game!',
      rating: 5
    },
    {
      name: 'Marcus Chen',
      role: 'Tech Lead & Commuter',
      quote: 'The AI Route Optimizer showed me that taking the express train saves me 82% carbon compared to my hybrid car. Truly eye-opening dashboard!',
      rating: 5
    },
    {
      name: 'Elena Rostova',
      role: 'Community Activist',
      quote: 'Our team completed a 1,000kg CO₂ reduction challenge. Seeing our group impact visually displayed on the charts is incredibly motivating.',
      rating: 5
    }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col bg-[#030712]">
      {/* Background ambient glowing spheres */}
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <Navbar />

      {/* 1. Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-4 md:px-8 pt-12 md:pt-20 pb-16 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-left space-y-6 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-emerald-400">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            <span>Next-Generation Eco-Tech Platform</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white tracking-tight">
            Track, Reduce & Offset Your Carbon Footprint with{' '}
            <span className="text-gradient">EcoTrack AI</span>
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed">
            Unleash the power of artificial intelligence to calculate your ecological footprint. Complete daily eco-challenges, earn virtual badges, and fund certified global offset projects with your gameplay XP.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link 
              href="/calculator" 
              className="flex items-center justify-center space-x-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-gray-950 font-bold rounded-2xl shadow-[0_4px_20px_rgba(16,185,129,0.3)] transition-all duration-200"
            >
              <span>Calculate Carbon Baseline</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/dashboard" 
              className="flex items-center justify-center space-x-2 px-8 py-4 bg-white/5 hover:bg-white/10 active:scale-95 text-white font-bold rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-200"
            >
              <span>Launch Dashboard</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>
          </div>
        </div>

        <div className="flex-1 flex justify-center items-center">
          <EarthVisualizer />
        </div>
      </section>

      {/* 2. Statistics Grid */}
      <section className="w-full bg-white/[0.01] border-y border-white/5 py-10 my-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <p className={`text-2xl md:text-4xl font-extrabold tracking-tight ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm font-semibold text-gray-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. AI Assistant Showcase */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Your Personal AI Sustainability Coach
            </h2>
            <p className="text-gray-400 leading-relaxed">
              Meet EcoBuddy. Powered by Gemini, your virtual coach analyzes your carbon profile to recommend context-aware habit changes, sustainable products, and smart travel options based on weather conditions.
            </p>
            <ul className="space-y-3.5">
              {[
                'Contextual travel and fuel-efficiency recommendations',
                'Weather-based energy conservation triggers',
                'Personalized weekly roadmaps with quantifiable CO₂ savings',
                'Conversational answers to complex sorting & recycling queries'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link 
                href="/ai-assistant"
                className="inline-flex items-center space-x-2 text-emerald-400 hover:text-emerald-300 font-bold transition-colors"
              >
                <span>Chat with EcoBuddy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <GlassCard className="relative overflow-hidden p-6 border-glow" glow="green" hoverEffect={false}>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">EcoBuddy AI Coach</h3>
                    <p className="text-xs text-emerald-400 font-semibold">Active Assistant</p>
                  </div>
                </div>
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex justify-end">
                  <div className="bg-white/5 border border-white/5 rounded-2xl rounded-tr-none px-4 py-3 max-w-[85%] text-gray-200">
                    Which is greener: driving my gas sedan for 40 miles or flying on a short commuter route?
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-2xl rounded-tl-none px-4 py-3 max-w-[85%] text-gray-300 space-y-2">
                    <p className="font-semibold text-emerald-400 text-xs">AI Response</p>
                    <p>🚗 Driving your gas sedan produces approx 16.2 kg CO₂.</p>
                    <p>✈️ A short flight produces approx 45.1 kg CO₂ per passenger. Flying has a 2.7x higher footprint because takeoffs are incredibly energy intensive!</p>
                    <p className="text-xs text-gray-500 italic">Recommendation: Choose rail if available, saving 88% carbon over flying.</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* 4. Core Features Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Comprehensive Sustainable Toolkit
          </h2>
          <p className="text-gray-400">
            Everything you need to understand, record, and steadily diminish your carbon footprint in one high-tech environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={idx} className="flex flex-col justify-between h-full p-6 group">
                <div className="space-y-4">
                  <div className="p-3 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                <div className="pt-6">
                  <Link 
                    href={feature.link}
                    className="flex items-center space-x-1.5 text-xs font-bold text-gray-300 group-hover:text-emerald-400 transition-colors"
                  >
                    <span>Open Feature</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Created for Collective Local Action
          </h2>
          <p className="text-gray-400">
            Hear from our growing ecosystem of climate-conscious users driving impact worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <GlassCard key={idx} hoverEffect={false} className="flex flex-col justify-between p-6">
              <p className="text-sm text-gray-400 italic leading-relaxed">
                "{t.quote}"
              </p>
              <div className="pt-6 flex items-center justify-between border-t border-white/5 mt-4">
                <div>
                  <p className="font-bold text-sm text-white">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
                <div className="flex space-x-0.5">
                  {[...Array(t.rating)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-xs">★</span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 6. Call to Action (CTA) */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-12">
        <GlassCard 
          className="relative overflow-hidden p-8 md:p-12 text-center space-y-6 border-glow"
          glow="green"
          hoverEffect={false}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full filter blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full filter blur-3xl pointer-events-none" />

          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Ready to Take Command of Your Carbon Footprint?
          </h2>
          <p className="text-gray-400 text-base max-w-2xl mx-auto">
            Join thousands of active users setting reduction targets, scanning rewards QR codes, planting trees via virtual points, and creating community impact.
          </p>
          <div className="pt-2">
            <Link 
              href="/calculator" 
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:opacity-95 text-gray-950 font-bold rounded-2xl shadow-xl transition-all duration-200"
            >
              <span>Get Started Now (It's Free)</span>
              <ArrowRight className="w-5 h-5 text-gray-950 animate-pulse" />
            </Link>
          </div>
        </GlassCard>
      </section>

      {/* 7. Footer */}
      <footer className="w-full bg-[#02050c] border-t border-white/5 mt-auto py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <Leaf className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-sm tracking-tight text-white">EcoTrack AI © 2026</span>
          </div>

          <div className="flex space-x-6 text-sm text-gray-500">
            <Link href="/dashboard" className="hover:text-emerald-400 transition-colors">Dashboard</Link>
            <Link href="/calculator" className="hover:text-emerald-400 transition-colors">Calculator</Link>
            <Link href="/challenges" className="hover:text-emerald-400 transition-colors">Challenges</Link>
            <Link href="/ai-assistant" className="hover:text-emerald-400 transition-colors">AI Coach</Link>
            <Link href="/marketplace" className="hover:text-emerald-400 transition-colors">Marketplace</Link>
          </div>

          <p className="text-xs text-gray-600">
            Fostering environmental awareness through intelligent gamification.
          </p>
        </div>
      </footer>
    </div>
  );
}
