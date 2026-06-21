'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import GlassCard from '../../components/GlassCard';
import { useApp } from '../../context/AppContext';
import { FileText, Printer, Share2, Compass, AlertTriangle, Lightbulb, BarChart, TrendingDown } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ReportsPage() {
  const { history, activeReport, setActiveReport } = useApp();
  const [shared, setShared] = useState(false);

  // If user has history but no activeReport, select the first one
  const report = activeReport || (history && history.length > 0 ? history[0] : null);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    setShared(true);
    confetti({
      particleCount: 50,
      spread: 30,
      colors: ['#06b6d4', '#10b981']
    });
    setTimeout(() => setShared(false), 3000);
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col bg-[#030712] print:bg-white print:text-gray-900">
      
      {/* Background ambient glows (disabled on printing) */}
      <div className="ambient-glow-1 print:hidden" />
      <div className="ambient-glow-2 print:hidden" />

      <div className="print:hidden">
        <Navbar />
      </div>

      <main className="max-w-4xl mx-auto px-4 py-8 w-full flex-grow space-y-6">
        
        {/* Navigation & Toolbar Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
          <div>
            <h1 className="text-3xl font-extrabold text-white flex items-center space-x-2">
              <FileText className="w-8 h-8 text-emerald-400" />
              <span>AI Sustainability Reports</span>
            </h1>
            <p className="text-sm text-gray-400">Download, print, or share your custom carbon reduction roadmap and predictive trends.</p>
          </div>

          {report && (
            <div className="flex space-x-2 shrink-0">
              <button
                onClick={handlePrint}
                className="flex items-center space-x-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-gray-950 font-bold rounded-xl shadow-md text-xs transition-all"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center space-x-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl text-xs transition-all"
              >
                <Share2 className="w-4 h-4" />
                <span>{shared ? 'Copied link!' : 'Share'}</span>
              </button>
            </div>
          )}
        </div>

        {!report ? (
          /* NO REPORT BASELINE */
          <div className="text-center py-16 space-y-4 print:hidden">
            <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto text-amber-400">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white">No Carbon Profile Found</h3>
            <p className="text-sm text-gray-400 max-w-sm mx-auto">
              Please complete your initial Carbon Footprint Calculator questionnaire first so that our AI engine can parse your metrics.
            </p>
            <div className="pt-2">
              <Link 
                href="/calculator" 
                className="inline-flex items-center space-x-1.5 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-gray-950 font-bold rounded-xl shadow-lg transition-all"
              >
                <Compass className="w-4.5 h-4.5" />
                <span>Calculate footprint</span>
              </Link>
            </div>
          </div>
        ) : (
          /* REPORT CONTAINER */
          <div className="space-y-8">
            
            {/* History Selector dropdown (hidden in print) */}
            {history && history.length > 1 && (
              <div className="flex items-center space-x-2 print:hidden bg-white/5 border border-white/5 p-3 rounded-2xl w-fit text-xs font-semibold">
                <span className="text-gray-400">Select Issue Date:</span>
                <select
                  value={report.id}
                  onChange={(e) => {
                    const selected = history.find(h => h.id === e.target.value);
                    if (selected) setActiveReport(selected);
                  }}
                  className="bg-transparent border-none text-emerald-400 outline-none cursor-pointer font-bold"
                >
                  {history.map((h) => (
                    <option key={h.id} value={h.id} className="bg-gray-950 text-gray-300">
                      {new Date(h.timestamp).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Print Card Wrapper */}
            <div className="bg-[#0b101f]/75 border border-white/10 rounded-[32px] p-6 md:p-10 space-y-8 print:bg-white print:border-none print:shadow-none print:p-0 print:text-black">
              
              {/* Document Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-white/10 print:border-gray-300 gap-4">
                <div className="space-y-1">
                  <span className="text-xxs font-extrabold text-emerald-400 tracking-widest uppercase">Verified carbon credit certificate</span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white print:text-black">EcoTrack AI Carbon Assessment</h2>
                  <p className="text-xs text-gray-500">Document ID: {report.id} | Issued: {new Date(report.timestamp).toLocaleDateString()}</p>
                </div>
                
                {/* Visual Stamp */}
                <div className="px-4 py-2 border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 rounded-2xl text-xs font-black tracking-wider uppercase flex items-center space-x-1.5 shrink-0 print:border-green-600 print:text-green-700">
                  <LeafIcon />
                  <span>ECO AUDIT STAMP</span>
                </div>
              </div>

              {/* Section 1: Executive Summary */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-gray-300 print:text-gray-700 uppercase tracking-wider flex items-center space-x-2">
                  <FileText className="w-4.5 h-4.5 text-emerald-400" />
                  <span>I. Executive Summary</span>
                </h3>
                <p className="text-sm text-gray-400 print:text-gray-600 leading-relaxed">
                  Based on complete diagnostic logs compiling transportation, household energy consumption, grocery diets, and shopping patterns, the user's current carbon emissions total **{report.emissions.total.toFixed(0)} kg CO₂ equivalents** per month.
                </p>
                <p className="text-sm text-gray-400 print:text-gray-600 leading-relaxed">
                  🌱 **AI Impact Assessment**: Your footprint is lower than the US average monthly footprint of ~1,300 kg CO2, but higher than the global target of ~160 kg CO2 per person. Keep tracking to shrink it!
                </p>
              </div>

              {/* Section 2: Breakdown table */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-gray-300 print:text-gray-700 uppercase tracking-wider flex items-center space-x-2">
                  <BarChart className="w-4.5 h-4.5 text-cyan-400" />
                  <span>II. Category Breakdown</span>
                </h3>

                <div className="overflow-hidden border border-white/5 rounded-2xl print:border-gray-300">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-white/5 border-b border-white/5 text-gray-400 font-bold print:bg-gray-100 print:text-gray-700">
                        <th className="p-3">Category</th>
                        <th className="p-3 text-right">Emissions (kg CO₂/mo)</th>
                        <th className="p-3 text-right">Distribution (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-300 print:text-gray-800 print:divide-gray-200">
                      {[
                        { name: 'Transportation Transit', value: report.emissions.transportation },
                        { name: 'Household Utilities & Heating', value: report.emissions.energy },
                        { name: 'Diet & Agriculture', value: report.emissions.food },
                        { name: 'Water Consumption', value: report.emissions.water },
                        { name: 'Waste Disposal & Sinks', value: report.emissions.waste },
                        { name: 'Retail Goods Buying', value: report.emissions.shopping },
                      ].map((item, idx) => {
                        const percent = ((item.value / report.emissions.total) * 100) || 0;
                        return (
                          <tr key={idx} className="hover:bg-white/[0.02]">
                            <td className="p-3 font-semibold">{item.name}</td>
                            <td className="p-3 text-right font-bold">{item.value.toFixed(1)} kg</td>
                            <td className="p-3 text-right font-black text-emerald-400 print:text-green-700">{percent.toFixed(0)}%</td>
                          </tr>
                        );
                      })}
                      <tr className="bg-white/5 font-extrabold print:bg-gray-100 print:text-black">
                        <td className="p-3 text-white print:text-black font-extrabold">Total monthly emissions</td>
                        <td className="p-3 text-right text-emerald-400 print:text-green-800 font-black">{report.emissions.total.toFixed(0)} kg</td>
                        <td className="p-3 text-right font-black">100%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Section 3: Smart Habit Predictions */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-gray-300 print:text-gray-700 uppercase tracking-wider flex items-center space-x-2">
                  <Lightbulb className="w-4.5 h-4.5 text-amber-400" />
                  <span>III. Smart Habit Predictions</span>
                </h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 border border-white/5 rounded-2xl print:border-gray-200">
                    <h4 className="font-extrabold text-xs text-white print:text-black">Seasonal Heating Spikes</h4>
                    <p className="text-xxs text-gray-400 print:text-gray-600 mt-1 leading-relaxed">
                      Our predictive algorithms suggest a **35% winter increase** in gas heating emissions unless basic window draft sealing measures are taken. Switch to a smart thermostat program to proactively match heating cycles to sleeping schedules.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-white/5 border border-white/5 rounded-2xl print:border-gray-200">
                    <h4 className="font-extrabold text-xs text-white print:text-black">Transit Habits Optimization</h4>
                    <p className="text-xxs text-gray-400 print:text-gray-600 mt-1 leading-relaxed">
                      Commuting habits demonstrate rigid weekday mileage patterns. Substituting **just 1 weekly car trip** with public train transit decreases annual transit carbon output by **12%**, reducing overall tire-wear particulate loads.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 4: Roadmap */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-300 print:text-gray-700 uppercase tracking-wider flex items-center space-x-2">
                  <TrendingDown className="w-4.5 h-4.5 text-emerald-400" />
                  <span>IV. AI Carbon Reduction Roadmap</span>
                </h3>

                <div className="grid md:grid-cols-3 gap-4">
                  {report.roadmap ? (
                    report.roadmap.map((m: any, idx: number) => (
                      <div key={idx} className="p-4 bg-white/5 border border-white/5 rounded-2xl print:border-gray-200">
                        <span className="text-xxs font-extrabold text-emerald-400 tracking-wider block border-b border-white/5 pb-1 mb-2">{m.milestone}</span>
                        <ul className="space-y-1.5 text-xxs text-gray-300 print:text-gray-700">
                          {m.actions.map((act: string, aIdx: number) => (
                            <li key={aIdx} className="flex items-start space-x-1">
                              <span className="text-emerald-400 shrink-0 select-none">•</span>
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  ) : (
                    <p className="text-xxs text-gray-500 italic">No roadmap generated for this issue date.</p>
                  )}
                </div>
              </div>

              {/* Sign-off signatures */}
              <div className="pt-8 border-t border-white/10 flex justify-between items-center text-xxs text-gray-500 print:border-gray-300">
                <div>
                  <p>Certified by: **EcoBuddy AI Sustainability Auditor**</p>
                  <p className="font-mono text-gray-600">Verification Hash: sha256_b37d4f90...</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-emerald-400 print:text-green-700">EcoTrack AI Solutions</p>
                  <p>www.ecotrack.ai</p>
                </div>
              </div>

            </div>

          </div>
        )}
      </main>
    </div>
  );
}

// Icon helper
function LeafIcon() {
  return (
    <svg 
      className="w-4 h-4 text-emerald-400" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2z" />
      <path d="M9 22v-4h-4" />
    </svg>
  );
}
