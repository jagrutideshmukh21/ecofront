'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import GlassCard from '../../components/GlassCard';
import { useApp } from '../../context/AppContext';
import { 
  Car, Flame, Soup, ShoppingCart, Droplets, Trash2, 
  ArrowRight, ArrowLeft, RefreshCw, BarChart2, Calendar, FileText, CheckCircle
} from 'lucide-react';

export default function CalculatorPage() {
  const { submitCalculator } = useApp();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  // Form State
  const [transportation, setTransportation] = useState({
    carMiles: '50',
    carType: 'gas',
    publicTransitHours: '4',
    yearlyFlights: '2'
  });

  const [energy, setEnergy] = useState({
    electricityBill: '80',
    gasBill: '40',
    renewableSource: false
  });

  const [food, setFood] = useState({
    dietType: 'balanced',
    organicLocal: 'sometimes'
  });

  const [shopping, setShopping] = useState({
    frequency: 'average',
    secondHand: 'sometimes'
  });

  const [water, setWater] = useState({
    showerTime: '8',
    waterSavingFixtures: false
  });

  const [waste, setWaste] = useState({
    recyclePlastic: true,
    recyclePaper: true,
    recycleMetal: false,
    compost: false
  });

  const handleNext = () => setStep(prev => Math.min(prev + 1, 6));
  const handlePrev = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = { transportation, energy, food, shopping, water, waste };
      const report = await submitCalculator(payload);
      if (report) {
        setResult(report);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setResult(null);
    setStep(1);
  };

  const stepsData = [
    { title: 'Transportation', icon: Car, progress: 16.6 },
    { title: 'Home Energy', icon: Flame, progress: 33.3 },
    { title: 'Diet & Food', icon: Soup, progress: 50 },
    { title: 'Consumer Shopping', icon: ShoppingCart, progress: 66.6 },
    { title: 'Water Usage', icon: Droplets, progress: 83.3 },
    { title: 'Waste & Recycling', icon: Trash2, progress: 100 }
  ];

  const currentStep = stepsData[step - 1];
  const StepIcon = currentStep.icon;

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col bg-[#030712]">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8 w-full flex-grow flex flex-col justify-center">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            AI Carbon footprint <span className="text-gradient">Calculator</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Input your routine habits. Our AI evaluates and returns a customized reduction strategy.
          </p>
        </div>

        {!result ? (
          /* MULTI STEP FORM */
          <div className="space-y-6">
            {/* Steps Progress Counter */}
            <div className="grid grid-cols-6 gap-2 bg-white/5 p-2 rounded-2xl border border-white/5 text-xs text-center font-semibold text-gray-500">
              {stepsData.map((s, idx) => {
                const sNum = idx + 1;
                const isPassed = step > sNum;
                const isCurrent = step === sNum;
                return (
                  <div 
                    key={idx} 
                    className={`py-1.5 rounded-lg transition-all ${
                      isPassed ? 'text-emerald-400 bg-emerald-500/10' : isCurrent ? 'text-white bg-white/10' : ''
                    }`}
                  >
                    <span className="hidden sm:inline">{s.title}</span>
                    <span className="sm:hidden">{sNum}</span>
                  </div>
                );
              })}
            </div>

            {/* Form Glass Panel */}
            <GlassCard className="relative p-6 md:p-8" glow="green" hoverEffect={false}>
              {/* Form Title & Icon */}
              <div className="flex items-center space-x-3 pb-4 border-b border-white/10 mb-6">
                <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                  <StepIcon className="w-6 h-6 text-emerald-400 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white">Step {step}: {currentStep.title}</h3>
                  <p className="text-xs text-gray-400">Section details feed into your ecological score.</p>
                </div>
              </div>

              {/* Form Inputs based on Step */}
              <div className="min-h-[220px] transition-all duration-300">
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-300">Car Miles Driven (per week)</label>
                        <input 
                          type="number"
                          value={transportation.carMiles}
                          onChange={(e) => setTransportation({ ...transportation, carMiles: e.target.value })}
                          className="w-full p-3 glass-input text-sm"
                          style={{ color: '#fff', WebkitTextFillColor: '#fff', caretColor: '#10b981' }}
                          placeholder="e.g. 50"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-300">Car Propulsion Type</label>
                        <select 
                          value={transportation.carType}
                          onChange={(e) => setTransportation({ ...transportation, carType: e.target.value })}
                          className="w-full p-3 bg-gray-900 border border-white/10 rounded-xl text-sm outline-none focus:border-emerald-400"
                          style={{ color: '#fff', WebkitTextFillColor: '#fff', backgroundColor: '#111827' }}
                        >
                          <option value="gas">Standard Petrol/Gasoline</option>
                          <option value="hybrid">Hybrid Engine</option>
                          <option value="electric">Electric Vehicle (EV)</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-300">Public Transit (hours/week)</label>
                        <input 
                          type="number"
                          value={transportation.publicTransitHours}
                          onChange={(e) => setTransportation({ ...transportation, publicTransitHours: e.target.value })}
                          className="w-full p-3 glass-input text-sm"
                          style={{ color: '#fff', WebkitTextFillColor: '#fff', caretColor: '#10b981' }}
                          placeholder="e.g. 5"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-300">Air Travel flights (per year)</label>
                        <input 
                          type="number"
                          value={transportation.yearlyFlights}
                          onChange={(e) => setTransportation({ ...transportation, yearlyFlights: e.target.value })}
                          className="w-full p-3 glass-input text-sm"
                          style={{ color: '#fff', WebkitTextFillColor: '#fff', caretColor: '#10b981' }}
                          placeholder="e.g. 2"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-300">Monthly Electricity bill ($)</label>
                        <input 
                          type="number"
                          value={energy.electricityBill}
                          onChange={(e) => setEnergy({ ...energy, electricityBill: e.target.value })}
                          className="w-full p-3 glass-input text-sm"
                          style={{ color: '#fff', WebkitTextFillColor: '#fff', caretColor: '#10b981' }}
                          placeholder="e.g. 80"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-300">Monthly Gas/heating bill ($)</label>
                        <input 
                          type="number"
                          value={energy.gasBill}
                          onChange={(e) => setEnergy({ ...energy, gasBill: e.target.value })}
                          className="w-full p-3 glass-input text-sm"
                          style={{ color: '#fff', WebkitTextFillColor: '#fff', caretColor: '#10b981' }}
                          placeholder="e.g. 40"
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-4 bg-white/5 border border-white/5 rounded-2xl mt-2">
                      <input 
                        type="checkbox"
                        id="renewables"
                        checked={energy.renewableSource}
                        onChange={(e) => setEnergy({ ...energy, renewableSource: e.target.checked })}
                        className="w-4.5 h-4.5 accent-emerald-500 rounded"
                      />
                      <label htmlFor="renewables" className="text-sm font-medium text-gray-300 cursor-pointer">
                        Our energy utility matches 100% clean/renewable sources (Solar/Wind)
                      </label>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-300">Diet Type</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { val: 'meat-heavy', label: 'Meat Heavy', desc: 'Frequent red meat' },
                          { val: 'balanced', label: 'Balanced', desc: 'Mix of meat & veg' },
                          { val: 'vegetarian', label: 'Vegetarian', desc: 'No meat, has dairy' },
                          { val: 'vegan', label: 'Vegan', desc: '100% plant based' }
                        ].map((d) => (
                          <button
                            key={d.val}
                            type="button"
                            onClick={() => setFood({ ...food, dietType: d.val })}
                            className={`p-3 text-left rounded-xl border text-sm transition-all ${
                              food.dietType === d.val 
                                ? 'bg-emerald-500/10 border-emerald-400 text-emerald-400' 
                                : 'bg-white/5 border-white/5 hover:bg-white/10 text-gray-300'
                            }`}
                          >
                            <p className="font-bold">{d.label}</p>
                            <p className="text-xxs text-gray-400 mt-1">{d.desc}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300">Organic & Local Produce Selection</label>
                      <select 
                        value={food.organicLocal}
                        onChange={(e) => setFood({ ...food, organicLocal: e.target.value })}
                        className="w-full p-3 bg-gray-900 border border-white/10 rounded-xl text-sm outline-none focus:border-emerald-400"
                        style={{ color: '#fff', WebkitTextFillColor: '#fff', backgroundColor: '#111827' }}
                      >
                        <option value="never">Rarely or Never local/organic</option>
                        <option value="sometimes">Sometimes local/organic (approx 30%)</option>
                        <option value="always">Most of the time / local-only (above 70%)</option>
                      </select>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300">Retail & Consumer Shopping habits</label>
                      <select 
                        value={shopping.frequency}
                        onChange={(e) => setShopping({ ...shopping, frequency: e.target.value })}
                        className="w-full p-3 bg-gray-900 border border-white/10 rounded-xl text-sm"
                        style={{ color: '#fff', WebkitTextFillColor: '#fff', backgroundColor: '#111827' }}
                      >
                        <option value="low">Minimalist (Buy only essentials)</option>
                        <option value="average">Average (Occasional clothes, electronics, goods)</option>
                        <option value="high">Frequent (Frequent packages, trending gadgets/fashion)</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300">Second-Hand/Refurbished Buying</label>
                      <select 
                        value={shopping.secondHand}
                        onChange={(e) => setShopping({ ...shopping, secondHand: e.target.value })}
                        className="w-full p-3 bg-gray-900 border border-white/10 rounded-xl text-sm"
                        style={{ color: '#fff', WebkitTextFillColor: '#fff', backgroundColor: '#111827' }}
                      >
                        <option value="never">Prefer buying new items always</option>
                        <option value="sometimes">Sometimes buy second-hand clothing/refurbished gear</option>
                        <option value="always">Always seek second-hand first before buying new</option>
                      </select>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300">Average Shower Length (minutes)</label>
                      <input 
                        type="range"
                        min="2"
                        max="25"
                        value={water.showerTime}
                        onChange={(e) => setWater({ ...water, showerTime: e.target.value })}
                        className="w-full accent-emerald-500"
                      />
                      <div className="flex justify-between text-xs text-gray-400 font-bold px-1">
                        <span>2 min</span>
                        <span className="text-emerald-400 font-bold">{water.showerTime} Minutes</span>
                        <span>25 min</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-4 bg-white/5 border border-white/5 rounded-2xl mt-4">
                      <input 
                        type="checkbox"
                        id="fixtures"
                        checked={water.waterSavingFixtures}
                        onChange={(e) => setWater({ ...water, waterSavingFixtures: e.target.checked })}
                        className="w-4.5 h-4.5 accent-emerald-500 rounded"
                      />
                      <label htmlFor="fixtures" className="text-sm font-medium text-gray-300 cursor-pointer">
                        Our showers and faucets utilize low-flow water aerators/saving fixtures
                      </label>
                    </div>
                  </div>
                )}

                {step === 6 && (
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-gray-300 block">Waste Disposal & Management (Select all that apply)</label>
                    
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        { key: 'recyclePlastic', label: 'Recycle Plastics', desc: 'Sort plastics out of general garbage' },
                        { key: 'recyclePaper', label: 'Recycle Paper & Cardboard', desc: 'Separate cardboard and junk mail' },
                        { key: 'recycleMetal', label: 'Recycle Aluminum & Metal', desc: 'Sort beverage cans and tins' },
                        { key: 'compost', label: 'Compost Organic Waste', desc: 'Divert food waste to garden soil' }
                      ].map((item) => (
                        <div 
                          key={item.key}
                          onClick={() => setWaste({ ...waste, [item.key]: !waste[item.key as keyof typeof waste] })}
                          className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-center space-x-3 ${
                            waste[item.key as keyof typeof waste]
                              ? 'bg-emerald-500/10 border-emerald-400 text-white'
                              : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'
                          }`}
                        >
                          <input 
                            type="checkbox" 
                            checked={waste[item.key as keyof typeof waste]}
                            onChange={() => {}} // handled by div click
                            className="w-4 h-4 accent-emerald-500 cursor-pointer shrink-0" 
                          />
                          <div>
                            <p className="font-bold text-sm text-gray-200">{item.label}</p>
                            <p className="text-xxs text-gray-400">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Form Navigation Controls */}
              <div className="flex items-center justify-between border-t border-white/10 pt-6 mt-6">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={step === 1}
                  className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border border-white/10 text-xs font-bold text-gray-400 hover:text-gray-200 transition-all ${
                    step === 1 ? 'opacity-30 cursor-not-allowed' : ''
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                {step < 6 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center space-x-1.5 px-5 py-2.5 bg-white/5 hover:bg-white/10 active:scale-95 text-white border border-white/10 hover:border-white/20 text-xs font-bold rounded-xl transition-all"
                  >
                    <span>Next step</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex items-center space-x-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 active:scale-95 text-gray-950 font-bold rounded-xl shadow-lg transition-all"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>AI Analyzing Habits...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        <span>Generate AI Report</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </GlassCard>
          </div>
        ) : (
          /* ANALYSIS RESULT DISPLAY */
          <div className="space-y-8 animate-fade-in">
            {/* Main Emission Card */}
            <GlassCard className="p-8 border-glow text-center space-y-6" glow="green" hoverEffect={false}>
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-extrabold text-emerald-400 tracking-wider uppercase">Calculations Complete</p>
                <h2 className="text-2xl md:text-4xl font-extrabold text-white">Your Carbon Analysis</h2>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-lg mx-auto py-2">
                <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                  <p className="text-xxs font-bold text-gray-400 uppercase">Monthly Footprint</p>
                  <p className="text-xl md:text-2xl font-black text-white mt-1">{result.emissions.total.toFixed(0)} <span className="text-xs font-bold text-gray-400">kg CO₂</span></p>
                </div>
                <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                  <p className="text-xxs font-bold text-gray-400 uppercase">Projected Reduction</p>
                  <p className="text-xl md:text-2xl font-black text-emerald-400 mt-1">{result.trends?.projectedReductionPercentage || 25}%</p>
                </div>
                <div className="p-4 bg-white/5 border border-white/5 rounded-2xl col-span-2 md:col-span-1">
                  <p className="text-xxs font-bold text-gray-400 uppercase">Sustainability Score</p>
                  <p className="text-xl md:text-2xl font-black text-cyan-400 mt-1">
                    {Math.max(0, Math.min(100, Math.round(100 - (result.emissions.total / 15))))}/100
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed max-w-2xl mx-auto">
                🌱 **EcoBuddy's Assessment**: {result.suggestions[0]} {result.suggestions[1] || ''}
              </p>
            </GlassCard>

            {/* Roadmap & Suggestions Grid */}
            <div className="grid md:grid-cols-12 gap-6">
              {/* Detailed Roadmaps (left column) */}
              <div className="md:col-span-7 space-y-4">
                <h3 className="font-extrabold text-xl text-white flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-emerald-400" />
                  <span>AI Carbon Reduction Roadmap</span>
                </h3>
                
                <div className="space-y-4">
                  {result.roadmap && result.roadmap.map((m: any, idx: number) => (
                    <GlassCard key={idx} hoverEffect={false} className="p-5 border-l-4 border-l-emerald-500 rounded-l-none">
                      <div className="flex items-center justify-between pb-2 border-b border-white/5 mb-3">
                        <span className="font-extrabold text-sm text-emerald-400">{m.milestone}</span>
                        <span className="text-xxs font-bold bg-white/5 text-gray-400 px-2 py-0.5 rounded-full">{m.impact}</span>
                      </div>
                      <ul className="space-y-2">
                        {m.actions.map((act: string, aIdx: number) => (
                          <li key={aIdx} className="flex items-center space-x-2 text-xs text-gray-300">
                            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  ))}
                </div>
              </div>

              {/* Source Distribution & Action buttons (right column) */}
              <div className="md:col-span-5 space-y-6">
                <div className="space-y-4">
                  <h3 className="font-extrabold text-xl text-white flex items-center space-x-2">
                    <BarChart2 className="w-5 h-5 text-cyan-400" />
                    <span>Emissions Breakdown</span>
                  </h3>
                  
                  <GlassCard hoverEffect={false} className="p-5 space-y-4">
                    {[
                      { name: 'Transportation', value: result.emissions.transportation, color: 'bg-emerald-500' },
                      { name: 'Home Energy', value: result.emissions.energy, color: 'bg-cyan-500' },
                      { name: 'Diet & Food', value: result.emissions.food, color: 'bg-teal-500' },
                      { name: 'Water & Waste', value: result.emissions.water + result.emissions.waste, color: 'bg-indigo-500' },
                    ].map((source, idx) => {
                      const percentage = ((source.value / result.emissions.total) * 100) || 0;
                      return (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between text-xs font-bold text-gray-300">
                            <span>{source.name}</span>
                            <span>{percentage.toFixed(0)}% ({source.value.toFixed(0)} kg)</span>
                          </div>
                          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                            <div className={`h-full ${source.color}`} style={{ width: `${percentage}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </GlassCard>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => router.push('/dashboard')}
                    className="flex items-center justify-center space-x-2 p-4 bg-emerald-500 hover:bg-emerald-600 text-gray-950 font-bold rounded-2xl shadow-xl transition-all"
                  >
                    <BarChart2 className="w-5 h-5" />
                    <span>Go to Analytics Dashboard</span>
                  </button>

                  <button
                    onClick={() => router.push('/reports')}
                    className="flex items-center justify-center space-x-2 p-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl transition-all"
                  >
                    <FileText className="w-5 h-5 text-gray-400" />
                    <span>View Sustainability Report</span>
                  </button>

                  <button
                    onClick={resetForm}
                    className="flex items-center justify-center space-x-2 p-3 text-xs text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    <RefreshCw className="w-4.5 h-4.5" />
                    <span>Recalculate Footprint</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
