'use client';

import React, { useState, useRef, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import GlassCard from '../../components/GlassCard';
import { useApp } from '../../context/AppContext';
import { MessageSquare, Send, Sparkles, Mic, MicOff, Volume2, VolumeX, Lightbulb, Compass } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export default function AIAssistantPage() {
  const { user } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "🌱 **Hello! I'm EcoBuddy, your AI Sustainability Coach.**\n\nI can analyze your carbon footprint, suggest eco-friendly habits, explain recycling directives, or design carbon-reduction roadmaps. Ask me anything!",
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakEnabled, setSpeakEnabled] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Handle Speech synthesis (Text-to-Speech)
  const speak = (text: string) => {
    if (!speakEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    
    // Cancel any active speaking
    window.speechSynthesis.cancel();
    
    // Strip markdown formatting for cleaner speech
    const cleanText = text.replace(/[*#_`~]/g, '').replace(/\[(.*?)\]\(.*?\)/g, '$1');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Simulate Speech recognition (Speech-to-Text)
  const handleVoiceInput = () => {
    if (isListening) return;
    setIsListening(true);
    stopSpeaking();

    const voicePrompts = [
      "How do I recycle old electronics and batteries?",
      "Suggest 3 ways to reduce home energy emissions today.",
      "Is taking a train cleaner than driving an electric vehicle?",
      "Suggest a plant-based diet plan with high protein."
    ];

    // Pick a random voice prompt to simulate speaking
    const randomPrompt = voicePrompts[Math.floor(Math.random() * voicePrompts.length)];

    setTimeout(() => {
      setIsListening(false);
      setInput(randomPrompt);
    }, 2000);
  };

  const handleSend = async (textToSend: string) => {
    const text = textToSend.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: text,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    stopSpeaking();

    try {
      // Build request body including chat logs context
      const chatLogs = [...messages, userMsg].map(m => ({ role: m.role, content: m.content }));
      
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatLogs })
      });

      if (res.ok) {
        const data = await res.json();
        const replyMsg: ChatMessage = {
          role: 'assistant',
          content: data.content,
          timestamp: data.timestamp
        };
        setMessages(prev => [...prev, replyMsg]);
        speak(data.content);
      } else {
        throw new Error('Chat API returned error');
      }
    } catch (err) {
      // Fallback response simulation client side
      const replyText = simulateChatReply(text);
      const replyMsg: ChatMessage = {
        role: 'assistant',
        content: replyText,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, replyMsg]);
      speak(replyText);
    } finally {
      setLoading(false);
    }
  };

  // Simple client helper to simulate responses if server fails
  const simulateChatReply = (text: string) => {
    const q = text.toLowerCase();
    if (q.includes('recycle') || q.includes('bin') || q.includes('waste')) {
      return `♻️ **Waste Management Advice (Simulation)**:\n\nPlastics with numbers 1, 2, and 5 are highly recyclable. Cardboard must be clean of food oils (compost pizza boxes instead). Batteries contain heavy acids and should be dropped off at designated retail recycling deposits rather than home waste containers.\n\n*Would you like to log a recycling challenge for 180 XP?*`;
    }
    if (q.includes('energy') || q.includes('power') || q.includes('electricity')) {
      return `⚡ **Home Utility Efficiency (Simulation)**:\n\nUnplugging idling routers and charging banks eliminates 'vampire loads', saving up to $120 annually on power bills. Wash clothing in cold water (saves 90% washing machine energy), and match thermostat settings closer to ambient external levels.\n\n*Would you like me to draw a home solar implementation roadmap?*`;
    }
    if (q.includes('train') || q.includes('transit') || q.includes('car') || q.includes('vehicle')) {
      return `🚲 **Transit Comparison (Simulation)**:\n\nTaking electric commuter trains represents a massive 85% drop in carbon footprint compared to driving a standard gas sedan. Walking or bicycle travel is 100% carbon-neutral and keeps you fit!\n\n*Would you like to simulate a commute path in the Route Optimizer?*`;
    }
    return `🌱 **AI Coach Response (Simulation)**:\n\nThat is a great sustainability question! Small daily modifications add up. Focus on reducing beef intake, walking short distances, or hang-drying clothes to make an immediate impact. Keep up the great work!`;
  };

  const presetSuggestions = [
    { label: 'Ditch the Car tips', text: 'Suggest some eco-friendly transportation tips for commuting.' },
    { label: 'Energy savings', text: 'What are the easiest ways to save electricity bills at home?' },
    { label: 'Recycle rules', text: 'How do I recycle plastic waste and cardboard correctly?' },
    { label: 'Offset projects', text: 'Explain how carbon offset projects work.' }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col bg-[#030712]">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-grow grid lg:grid-cols-12 gap-8">
        
        {/* Left Column (Conversational Chatbox UI) */}
        <div className="lg:col-span-8 flex flex-col h-[75vh]">
          {/* Chat Window Glass Card */}
          <GlassCard className="flex flex-col flex-grow h-full p-4 overflow-hidden border-glow" glow="green" hoverEffect={false}>
            {/* Header info */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                  <Sparkles className="w-5 h-5 text-emerald-400 animate-spin-slow" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-white">EcoBuddy Assistant</h3>
                  <p className="text-xxs text-emerald-400 font-semibold">Active Coaching AI</p>
                </div>
              </div>

              {/* Speak Controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setSpeakEnabled(!speakEnabled)}
                  className={`p-2 rounded-lg border transition-all text-xs font-bold ${
                    speakEnabled 
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                      : 'bg-white/5 border-white/5 text-gray-500'
                  }`}
                  title={speakEnabled ? 'Text-to-Speech enabled' : 'Text-to-Speech disabled'}
                >
                  {speakEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>

                {isSpeaking && (
                  <button
                    onClick={stopSpeaking}
                    className="px-2.5 py-1.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 font-bold text-xxs rounded-lg hover:bg-rose-500/20"
                  >
                    Mute speech
                  </button>
                )}
              </div>
            </div>

            {/* Chat Messages Logs */}
            <div className="flex-grow overflow-y-auto space-y-4 pr-2 mb-4">
              {messages.map((m, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed border ${
                      m.role === 'user' 
                        ? 'bg-white/5 border-white/5 text-gray-200 rounded-tr-none' 
                        : 'bg-emerald-950/20 border-emerald-500/15 text-gray-300 rounded-tl-none'
                    }`}
                  >
                    {/* Render basic markdown bolding & lists */}
                    <div className="space-y-1.5 whitespace-pre-wrap">
                      {m.content.split('\n').map((line, lIdx) => {
                        let text = line;
                        // Replace headers
                        if (text.startsWith('## ')) {
                          return <h4 key={lIdx} className="font-extrabold text-sm text-emerald-400 mt-2">{text.replace('## ', '')}</h4>;
                        }
                        if (text.startsWith('### ')) {
                          return <h5 key={lIdx} className="font-bold text-xs text-white mt-2">{text.replace('### ', '')}</h5>;
                        }
                        // Handle bullet lists
                        if (text.startsWith('* ') || text.startsWith('- ')) {
                          return <p key={lIdx} className="pl-4 relative before:content-['•'] before:absolute before:left-1 before:text-emerald-400">{text.slice(2)}</p>;
                        }
                        return <p key={lIdx}>{text}</p>;
                      })}
                    </div>
                    <span className="text-xxs text-gray-600 block mt-2 text-right">
                      {new Date(m.timestamp).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-emerald-950/20 border border-emerald-500/10 rounded-2xl rounded-tl-none p-4 max-w-[85%] text-xs text-gray-400 flex items-center space-x-2">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    <span>EcoBuddy is thinking...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Inputs & Mic Button */}
            <div className="flex items-center space-x-2 border-t border-white/10 pt-4">
              {/* Mic button (voice simulator) */}
              <button
                onClick={handleVoiceInput}
                disabled={isListening}
                className={`p-3.5 rounded-xl border transition-all ${
                  isListening 
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-400 animate-pulse' 
                    : 'bg-white/5 border-white/5 text-gray-400 hover:text-gray-200 hover:bg-white/10'
                }`}
                title="Speak a sustainability query"
              >
                {isListening ? <Mic className="w-5 h-5 text-emerald-400 animate-ping" /> : <MicOff className="w-5 h-5" />}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder={isListening ? "Listening Spoken Query..." : "Ask EcoBuddy sustainable ideas..."}
                disabled={isListening || loading}
                className="flex-grow p-3.5 text-sm glass-input"
              />

              <button
                onClick={() => handleSend(input)}
                disabled={!input.trim() || loading}
                className="p-3.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 active:scale-95 text-gray-950 font-bold rounded-xl transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Right Column (Preset Suggestion Prompts & Score context) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Prompts cards */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-300">Quick Commands</h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
              {presetSuggestions.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(item.text)}
                  className="p-4 bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 text-left rounded-2xl flex items-start space-x-3 transition-all group"
                >
                  <Compass className="w-5 h-5 text-emerald-400 shrink-0 group-hover:rotate-45 transition-transform" />
                  <div>
                    <p className="font-extrabold text-xs text-white">{item.label}</p>
                    <p className="text-xxs text-gray-500 mt-1 line-clamp-2">{item.text}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* User Score Recommendations card */}
          {user && (
            <GlassCard hoverEffect={false} className="p-5 space-y-4 bg-cyan-950/10 border-cyan-500/20">
              <div className="flex items-center space-x-2">
                <Lightbulb className="w-5 h-5 text-cyan-400" />
                <h4 className="font-bold text-sm text-cyan-400">Carbon Context Recommendations</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Based on your current Carbon Score of **{user.carbonScore}/100** and monthly emissions of **{user.monthlyEmissions}kg**:
              </p>
              
              <div className="space-y-2 text-xxs font-semibold text-gray-300">
                {user.monthlyEmissions > 300 ? (
                  <p className="p-2.5 bg-white/5 rounded-xl border border-white/5">
                    🚨 **High Transit Emissions**: Try asking me: *"How can I set up carbon neutral carpools at work?"*
                  </p>
                ) : (
                  <p className="p-2.5 bg-white/5 rounded-xl border border-white/5">
                    👍 **Commuter Stats Approved**: Your transit footprint is healthy! Ask me: *"How can I reduce waste through packaging?"*
                  </p>
                )}
                
                {user.badges.includes("Recycling Champion") ? (
                  <p className="p-2.5 bg-white/5 rounded-xl border border-white/5">
                    🌟 **Recycling Champ unlocked**: You've mastered basic sorting. Ask me: *"What is a circular economy?"*
                  </p>
                ) : (
                  <p className="p-2.5 bg-white/5 rounded-xl border border-white/5">
                    💡 **Recycling Starter suggestion**: Learn the basics by asking: *"Which plastic numbers can actually be recycled?"*
                  </p>
                )}
              </div>
            </GlassCard>
          )}
        </div>

      </main>
    </div>
  );
}
