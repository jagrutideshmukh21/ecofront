'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import GlassCard from '../../components/GlassCard';
import { useApp } from '../../context/AppContext';
import { Users, Send, ThumbsUp, MessageSquare, Target, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CommunityPage() {
  const { user, posts, createPost, likePost, commentPost } = useApp();
  const [newPostText, setNewPostText] = useState('');
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});
  const [posting, setPosting] = useState(false);

  const handleCreatePost = async () => {
    const text = newPostText.trim();
    if (!text) return;
    
    setPosting(true);
    try {
      const success = await createPost(text);
      if (success) {
        setNewPostText('');
        confetti({
          particleCount: 80,
          spread: 45,
          colors: ['#10b981', '#34d399']
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setPosting(false);
    }
  };

  const handleLike = async (postId: string) => {
    await likePost(postId);
  };

  const handleCommentSubmit = async (postId: string) => {
    const text = commentInputs[postId]?.trim();
    if (!text) return;

    const success = await commentPost(postId, text);
    if (success) {
      setCommentInputs(prev => ({ ...prev, [postId]: '' }));
    }
  };

  const handleCommentKeyDown = (e: React.KeyboardEvent, postId: string) => {
    if (e.key === 'Enter') {
      handleCommentSubmit(postId);
    }
  };

  const teamGoals = [
    { title: 'Plant 10,000 Trees', current: 7850, target: 10000, desc: 'Global community reforestation target in Central America.' },
    { title: 'Ditch the Car June', current: 3200, target: 5000, desc: 'Commuters opting for rail or cycle journeys during June.' }
  ];

  const friendsList = [
    { name: 'EcoQueen_Sophia', emissions: 180, rank: 1 },
    { name: 'SolarPioneer', emissions: 240, rank: 2 },
    { name: user?.username || 'EcoWarrior', emissions: user?.monthlyEmissions || 280, rank: 3, isSelf: true },
    { name: 'NatureLover', emissions: 310, rank: 4 }
  ].sort((a, b) => a.emissions - b.emissions);

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col bg-[#030712]">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-grow grid lg:grid-cols-12 gap-8">
        
        {/* Left Column (Social Feed & Collective Goals) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Collective Goals Header */}
          <div className="space-y-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-extrabold text-white flex items-center space-x-2">
                <Users className="w-8 h-8 text-emerald-400" />
                <span>Community Hub</span>
              </h1>
              <p className="text-sm text-gray-400">Collaborate on group carbon goals, read green success feeds, and connect with peers.</p>
            </div>

            {/* Team goals card */}
            <GlassCard hoverEffect={false} className="p-6 border-glow" glow="green">
              <h3 className="font-extrabold text-sm text-white flex items-center space-x-2 pb-2 border-b border-white/5 mb-4">
                <Target className="w-4.5 h-4.5 text-emerald-400" />
                <span>Collective Team Carbon Goals (June)</span>
              </h3>
              
              <div className="space-y-4">
                {teamGoals.map((goal, idx) => {
                  const percent = (goal.current / goal.target) * 100;
                  return (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-gray-300">
                        <div>
                          <p className="text-white">{goal.title}</p>
                          <p className="text-xxs text-gray-500 font-semibold mt-0.5">{goal.desc}</p>
                        </div>
                        <span className="text-emerald-400">{goal.current.toLocaleString()} / {goal.target.toLocaleString()} ({percent.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          {/* Social Post Creator */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-300">Share Eco Updates</h3>
            
            <GlassCard hoverEffect={false} className="p-4 flex space-x-3 items-start">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-extrabold text-sm shrink-0">
                {user?.username?.charAt(0) || 'E'}
              </div>
              <div className="flex-grow space-y-3">
                <textarea
                  value={newPostText}
                  onChange={(e) => setNewPostText(e.target.value)}
                  placeholder="Share a sustainability success (e.g. Unplugged chargers or cycled 10 miles today)..."
                  className="w-full min-h-[75px] bg-transparent outline-none text-sm text-gray-200 resize-none border-b border-white/5 pb-2"
                />
                
                <div className="flex justify-between items-center">
                  <span className="text-xxs text-gray-500 font-semibold">Posting awards +50 XP to your level buffer!</span>
                  <button
                    onClick={handleCreatePost}
                    disabled={posting || !newPostText.trim()}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 active:scale-95 text-gray-950 font-bold rounded-xl text-xs transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Post Update</span>
                  </button>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Social Feed Logs */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-300">Eco Activity Feed</h3>
            
            <div className="space-y-4">
              {posts && posts.map((post) => (
                <GlassCard key={post.id} hoverEffect={false} className="p-5 space-y-4">
                  
                  {/* Author Header */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-bold text-sm text-gray-300">
                        {post.username?.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-xs text-white">{post.username}</h4>
                        <p className="text-xxs text-gray-500">{new Date(post.timestamp).toLocaleDateString()} {new Date(post.timestamp).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>

                    <span className="text-xxs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                      Verified Impact
                    </span>
                  </div>

                  {/* Post Content */}
                  <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {post.content}
                  </p>

                  {/* Post Actions (Like, Comment counts) */}
                  <div className="flex items-center space-x-4 border-y border-white/5 py-2 text-xxs font-bold text-gray-400">
                    <button 
                      onClick={() => handleLike(post.id)}
                      className="flex items-center space-x-1 hover:text-emerald-400 transition-colors"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 text-gray-500" />
                      <span>{post.likes} Cheers</span>
                    </button>
                    
                    <div className="flex items-center space-x-1">
                      <MessageSquare className="w-3.5 h-3.5 text-gray-500" />
                      <span>{post.comments.length} Comments</span>
                    </div>
                  </div>

                  {/* Comments Display Box */}
                  {post.comments.length > 0 && (
                    <div className="space-y-2 pl-3 border-l-2 border-white/5">
                      {post.comments.map((comment) => (
                        <div key={comment.id} className="text-xxs leading-relaxed bg-white/[0.01] p-2.5 rounded-xl">
                          <p className="text-gray-400"><strong className="text-white font-bold">{comment.username}</strong>: {comment.content}</p>
                          <span className="text-gray-600 font-semibold block mt-0.5">{new Date(comment.timestamp || Date.now()).toLocaleDateString()}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Write Comment Box */}
                  <div className="flex items-center space-x-2 pt-1">
                    <input
                      type="text"
                      value={commentInputs[post.id] || ''}
                      onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                      onKeyDown={(e) => handleCommentKeyDown(e, post.id)}
                      placeholder="Write a comment..."
                      className="flex-grow p-2.5 text-xxs glass-input"
                    />
                    <button
                      onClick={() => handleCommentSubmit(post.id)}
                      disabled={!commentInputs[post.id]?.trim()}
                      className="p-2.5 bg-white/5 hover:bg-white/10 hover:text-emerald-400 text-gray-400 rounded-xl transition-all"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </GlassCard>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (Friends carbon ranking & Team challenges cards) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Carbon outputs friend ranks */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-300">Eco-Commuters ranking</h3>
            <GlassCard hoverEffect={false} className="p-4 space-y-4">
              <div className="space-y-2">
                {friendsList.map((friend, idx) => (
                  <div 
                    key={idx}
                    className={`p-3 rounded-2xl border text-xxs flex justify-between items-center ${
                      friend.isSelf 
                        ? 'bg-emerald-500/10 border-emerald-400' 
                        : 'bg-white/5 border-white/5'
                    }`}
                  >
                    <div>
                      <p className={`font-bold ${friend.isSelf ? 'text-emerald-400' : 'text-gray-200'}`}>{friend.name}</p>
                      <p className="text-gray-500 font-semibold mt-0.5">Rank #{idx+1}</p>
                    </div>
                    <div className="text-right font-extrabold text-gray-300">
                      <p>{friend.emissions} kg</p>
                      <p className="text-gray-500 mt-0.5">Monthly CO₂</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center">
                <span className="text-xxs text-gray-500">Lower monthly carbon emission ranks you higher on this list.</span>
              </div>
            </GlassCard>
          </div>

          {/* Social Challenges info */}
          <GlassCard hoverEffect={false} className="p-5 space-y-3">
            <h4 className="font-bold text-sm text-white flex items-center space-x-2">
              <Award className="w-4.5 h-4.5 text-cyan-400" />
              <span>Team Badges Awards</span>
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Complete community challenges alongside your teammates to unlock unique community team badges and bonus multipliers.
            </p>
          </GlassCard>
        </div>

      </main>
    </div>
  );
}
