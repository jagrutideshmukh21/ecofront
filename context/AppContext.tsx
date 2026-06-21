'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Types
export interface User {
  id: string;
  username: string;
  email: string;
  xp: number;
  level: number;
  streak: number;
  lastStreakUpdate: string;
  carbonScore: number;
  monthlyEmissions: number;
  badges: string[];
  targetEmissions: number;
}

export interface CalculatorResult {
  id: string;
  userId: string;
  timestamp: string;
  emissions: {
    transportation: number;
    energy: number;
    food: number;
    waste: number;
    water: number;
    shopping: number;
    total: number;
  };
  suggestions: string[];
  roadmap?: Array<{ milestone: string; actions: string[]; impact: string }>;
  trends?: { prediction: string; projectedReductionPercentage: number };
}

export interface Challenge {
  id: string;
  title: string;
  category: string;
  xp: number;
  description: string;
  completed: boolean;
  daily: boolean;
}

export interface Comment {
  id: string;
  username: string;
  content: string;
  timestamp: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  content: string;
  likes: number;
  comments: Comment[];
  timestamp: string;
}

export interface OffsetTransaction {
  id: string;
  userId: string;
  projectName: string;
  costXP: number;
  offsetKg: number;
  timestamp: string;
}

interface AppContextType {
  user: User | null;
  history: CalculatorResult[];
  challenges: Challenge[];
  posts: Post[];
  transactions: OffsetTransaction[];
  loading: boolean;
  darkMode: boolean;
  activeReport: CalculatorResult | null;
  apiConnected: boolean;
  toggleTheme: () => void;
  fetchData: () => Promise<void>;
  resetUserStats: () => Promise<void>;
  submitCalculator: (inputs: any) => Promise<CalculatorResult | null>;
  completeChallenge: (id: string) => Promise<boolean>;
  claimQR: (code: string) => Promise<{ success: boolean; message: string; xp?: number }>;
  createPost: (content: string) => Promise<boolean>;
  likePost: (id: string) => Promise<boolean>;
  commentPost: (postId: string, content: string) => Promise<boolean>;
  buyOffset: (project: { name: string; cost: number; offset: number }) => Promise<{ success: boolean; message: string }>;
  setActiveReport: (report: CalculatorResult | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);
const API_URL = 'http://localhost:5000/api';

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [history, setHistory] = useState<CalculatorResult[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [transactions, setTransactions] = useState<OffsetTransaction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeReport, setActiveReportState] = useState<CalculatorResult | null>(null);
  const [apiConnected, setApiConnected] = useState<boolean>(false);

  // Load theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setDarkMode(false);
      document.documentElement.classList.add('light-mode');
    } else {
      setDarkMode(true);
      document.documentElement.classList.remove('light-mode');
    }
  }, []);

  const toggleTheme = () => {
    setDarkMode(prev => {
      const newVal = !prev;
      if (newVal) {
        document.documentElement.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
      }
      return newVal;
    });
  };

  const setActiveReport = (report: CalculatorResult | null) => {
    setActiveReportState(report);
  };

  // Check API status and fetch data
  const fetchData = async () => {
    setLoading(true);
    try {
      // Try calling user endpoint
      const userRes = await fetch(`${API_URL}/user`);
      if (userRes.ok) {
        const userData = await userRes.json();
        setUser(userData);
        setApiConnected(true);

        // Fetch history
        const histRes = await fetch(`${API_URL}/calculator/history`);
        if (histRes.ok) setHistory(await histRes.json());

        // Fetch challenges
        const chalRes = await fetch(`${API_URL}/challenges`);
        if (chalRes.ok) {
          const cData = await chalRes.json();
          setChallenges(cData.challenges || []);
        }

        // Fetch posts
        const postRes = await fetch(`${API_URL}/community/posts`);
        if (postRes.ok) setPosts(await postRes.json());

        // Fetch transactions
        const txRes = await fetch(`${API_URL}/marketplace/transactions`);
        if (txRes.ok) setTransactions(await txRes.json());
      } else {
        throw new Error('API server returned error status');
      }
    } catch (err) {
      console.log('📡 [Local Fallback] Express API server offline. Loading client-side simulation data.');
      setApiConnected(false);
      loadMockData();
    } finally {
      setLoading(false);
    }
  };

  const loadMockData = () => {
    // Seed initial mock states
    const mockUser: User = {
      id: "usr_mock",
      username: "EcoWarrior (Simulated)",
      email: "warrior@ecotrack.ai",
      xp: 450,
      level: 2,
      streak: 4,
      lastStreakUpdate: new Date().toISOString(),
      carbonScore: 78,
      monthlyEmissions: 280,
      badges: ["Eco Starter", "Transit Hero"],
      targetEmissions: 250
    };
    setUser(mockUser);

    const mockHistory: CalculatorResult[] = [
      {
        id: "res_mock_1",
        userId: "usr_mock",
        timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        emissions: { transportation: 150, energy: 100, food: 70, waste: 30, water: 15, shopping: 35, total: 400 },
        suggestions: ["Reduce your car trips.", "Eat less beef.", "Recycle plastics."]
      },
      {
        id: "res_mock_2",
        userId: "usr_mock",
        timestamp: new Date().toISOString(),
        emissions: { transportation: 90, energy: 80, food: 50, waste: 25, water: 15, shopping: 20, total: 280 },
        suggestions: ["Keep walking or using the bike.", "Switch off appliances when leaving the room.", "Keep purchasing local food."],
        roadmap: [
          { milestone: "Short-term (Week 1-4)", actions: ["Plant a balcony tree", "Hang dry clothing"], impact: "Saves 15kg CO2" },
          { milestone: "Medium-term (Month 2-6)", actions: ["Switch utility provider to green power", "Unplug vampire chargers"], impact: "Saves 70kg CO2" },
          { milestone: "Long-term (Year 1+)", actions: ["Purchase electric bicycle", "Switch from boiler to heat pump"], impact: "Saves 180kg CO2/year" }
        ],
        trends: {
          prediction: "Sustainable trends suggest a continued 15% reduction if actions are maintained.",
          projectedReductionPercentage: 15
        }
      }
    ];
    setHistory(mockHistory);
    setActiveReportState(mockHistory[1]);

    const mockChallenges: Challenge[] = [
      { id: "ch_1", title: "Meatless Day", category: "Food", xp: 150, description: "Have a fully vegetarian or vegan day.", completed: false, daily: true },
      { id: "ch_2", title: "Ditch the Car", category: "Transportation", xp: 200, description: "Walk, cycle, or take public transport instead of driving.", completed: false, daily: true },
      { id: "ch_3", title: "Unplug Idle Devices", category: "Energy", xp: 100, description: "Unplug chargers, appliances, and electronics when not in use.", completed: false, daily: true },
      { id: "ch_4", title: "Cold Water Wash", category: "Water", xp: 120, description: "Run a load of laundry using only cold water.", completed: false, daily: true },
      { id: "ch_5", title: "Zero Waste Hero", category: "Waste", xp: 180, description: "Do not use single-use plastics today.", completed: false, daily: true },
      { id: "ch_6", title: "Green Shopping", category: "Shopping", xp: 220, description: "Choose a sustainable or second-hand item instead of new.", completed: false, daily: true }
    ];
    setChallenges(mockChallenges);

    const mockPosts: Post[] = [
      {
        id: "post_1",
        userId: "usr_mock",
        username: "EcoWarrior (Simulated)",
        content: "Just completed the 'Ditch the Car' challenge today! Rode my bike 8km to the office. Saved around 2.4kg of CO2! 🚲🌱",
        likes: 12,
        comments: [
          { id: "c_1", username: "GreenTerra", content: "Awesome job! Keep it up! 🙌", timestamp: new Date().toISOString() }
        ],
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      },
      {
        id: "post_2",
        userId: "usr_other",
        username: "NatureLover",
        content: "Planted three tomato plants in my backyard garden. Growing your own food is a super fun way to cut down your food miles. 🍅✨",
        likes: 24,
        comments: [],
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
      }
    ];
    setPosts(mockPosts);

    const mockTransactions: OffsetTransaction[] = [
      {
        id: "tx_1",
        userId: "usr_mock",
        projectName: "Amazon Rainforest Conservation",
        costXP: 800,
        offsetKg: 100,
        timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
    setTransactions(mockTransactions);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // API submit actions
  const resetUserStats = async () => {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_URL}/user/reset`, { method: 'POST' });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          setHistory([]);
          setTransactions([]);
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      localStorage.clear();
      loadMockData();
    }
  };

  const submitCalculator = async (inputs: any) => {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_URL}/calculator`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(inputs)
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          setHistory(prev => [data.result, ...prev]);
          setActiveReportState(data.result);
          return data.result;
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      // Simulate carbon footprint calculation client-side
      const emissions = simulateCalculateEmissions(inputs);
      const mockResult: CalculatorResult = {
        id: `res_${Date.now()}`,
        userId: user?.id || 'usr_mock',
        timestamp: new Date().toISOString(),
        emissions,
        suggestions: [
          inputs.transportation.carMiles > 50 ? "Substitute car travel with trains or walking." : "Excellent transport baseline.",
          inputs.energy.renewableSource ? "Great renewable match." : "Look for a local green-power electricity tier.",
          inputs.food.dietType === 'meat-heavy' ? "Introduce plant-based protein in meals." : "Vegetables reduce global food miles."
        ],
        roadmap: [
          { milestone: "Short-term (Week 1-4)", actions: ["Ditch car 2x weekly", "Wash laundry on cold cycle"], impact: "Saves 12kg CO2" },
          { milestone: "Medium-term (Month 2-6)", actions: ["Purchase energy saving light bulbs", "Draft proof windows"], impact: "Saves 35kg CO2" },
          { milestone: "Long-term (Year 1+)", actions: ["Invest in home battery or solar charging"], impact: "Cuts energy output by 40%" }
        ],
        trends: {
          prediction: "Your simulated trends indicate a 20% future drop with proposed roadmaps.",
          projectedReductionPercentage: 20
        }
      };

      setHistory(prev => [mockResult, ...prev]);
      setActiveReportState(mockResult);

      if (user) {
        const updatedUser = { ...user };
        updatedUser.monthlyEmissions = Math.round(emissions.total);
        updatedUser.carbonScore = Math.max(0, Math.min(100, Math.round(100 - (emissions.total / 15))));
        if (!updatedUser.badges.includes("Carbon Conscious")) {
          updatedUser.badges.push("Carbon Conscious");
        }
        // Award XP
        let nextXP = updatedUser.xp + 150;
        let nextLevel = updatedUser.level;
        if (nextXP >= nextLevel * 500) {
          nextXP -= nextLevel * 500;
          nextLevel += 1;
          updatedUser.badges.push(`Level ${nextLevel} Graduate`);
        }
        updatedUser.xp = nextXP;
        updatedUser.level = nextLevel;
        setUser(updatedUser);
      }
      return mockResult;
    }
    return null;
  };

  const simulateCalculateEmissions = (inputs: any) => {
    const carM = parseFloat(inputs.transportation?.carMiles || 0) * 0.4 * 4.3;
    const transit = parseFloat(inputs.transportation?.publicTransitHours || 0) * 1.5 * 4.3;
    const electricity = parseFloat(inputs.energy?.electricityBill || 0) * 1.0;
    const food = inputs.food?.dietType === 'meat-heavy' ? 140 : inputs.food?.dietType === 'vegan' ? 30 : 70;
    const waste = inputs.waste?.recyclePlastic ? 15 : 40;
    const water = parseFloat(inputs.water?.showerTime || 8) * 0.1 * 30;
    const total = carM + transit + electricity + food + waste + water;
    return {
      transportation: carM + transit,
      energy: electricity,
      food,
      waste,
      water,
      shopping: 20,
      total
    };
  };

  const completeChallenge = async (id: string) => {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_URL}/challenges/complete`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ challengeId: id })
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          setChallenges(prev => prev.map(c => c.id === id ? { ...c, completed: true } : c));
          return true;
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      // Client simulation
      const chal = challenges.find(c => c.id === id);
      if (chal && !chal.completed) {
        setChallenges(prev => prev.map(c => c.id === id ? { ...c, completed: true } : c));
        if (user) {
          const updatedUser = { ...user };
          updatedUser.streak += 1;
          
          let nextXP = updatedUser.xp + chal.xp;
          let nextLevel = updatedUser.level;
          if (nextXP >= nextLevel * 500) {
            nextXP -= nextLevel * 500;
            nextLevel += 1;
            updatedUser.badges.push(`Level ${nextLevel} Graduate`);
          }
          updatedUser.xp = nextXP;
          updatedUser.level = nextLevel;

          if (chal.category === "Transportation" && !updatedUser.badges.includes("Transit Hero")) {
            updatedUser.badges.push("Transit Hero");
          }
          if (updatedUser.streak >= 7 && !updatedUser.badges.includes("7-Day Streak")) {
            updatedUser.badges.push("7-Day Streak");
          }
          setUser(updatedUser);
        }
        return true;
      }
    }
    return false;
  };

  const claimQR = async (code: string) => {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_URL}/challenges/qr`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ qrCode: code })
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          return { success: true, message: data.message, xp: data.xpAwarded };
        } else {
          const errData = await res.json();
          return { success: false, message: errData.error || 'Invalid QR code' };
        }
      } catch (e) {
        return { success: false, message: 'Failed to connect to API server' };
      }
    } else {
      // Client simulation
      let xpAward = 0;
      let badgeEarn = "";
      let msg = "";
      const cleanCode = code.trim().toUpperCase();

      if (cleanCode === 'METRO_GREEN') {
        xpAward = 250;
        msg = "Metro ticket verified (Simulation)! Saved transport emissions.";
        badgeEarn = "Commute Champion";
      } else if (cleanCode === 'RECYCLE_BIN_4') {
        xpAward = 150;
        msg = "Recycling verified (Simulation)! Proper plastic waste disposal.";
        badgeEarn = "Recycling Champ";
      } else if (cleanCode === 'CUP_RETURN_OK') {
        xpAward = 100;
        msg = "Reusable cup verified (Simulation)! Keep up the zero-waste habits.";
        badgeEarn = "Zero Waste Hero";
      } else {
        return { success: false, message: "Invalid EcoTrack QR Code. Try 'METRO_GREEN', 'RECYCLE_BIN_4', or 'CUP_RETURN_OK'." };
      }

      if (user) {
        const updatedUser = { ...user };
        let nextXP = updatedUser.xp + xpAward;
        let nextLevel = updatedUser.level;
        if (nextXP >= nextLevel * 500) {
          nextXP -= nextLevel * 500;
          nextLevel += 1;
          updatedUser.badges.push(`Level ${nextLevel} Graduate`);
        }
        updatedUser.xp = nextXP;
        updatedUser.level = nextLevel;

        if (badgeEarn && !updatedUser.badges.includes(badgeEarn)) {
          updatedUser.badges.push(badgeEarn);
        }
        setUser(updatedUser);
      }
      return { success: true, message: msg, xp: xpAward };
    }
  };

  const createPost = async (content: string) => {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_URL}/community/posts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content })
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          setPosts(prev => [data.post, ...prev]);
          return true;
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      // Client simulation
      const newPost: Post = {
        id: `post_${Date.now()}`,
        userId: user?.id || 'usr_mock',
        username: user?.username || 'EcoWarrior',
        content,
        likes: 0,
        comments: [],
        timestamp: new Date().toISOString()
      };
      setPosts(prev => [newPost, ...prev]);
      if (user) {
        const updatedUser = { ...user };
        let nextXP = updatedUser.xp + 50;
        let nextLevel = updatedUser.level;
        if (nextXP >= nextLevel * 500) {
          nextXP -= nextLevel * 500;
          nextLevel += 1;
          updatedUser.badges.push(`Level ${nextLevel} Graduate`);
        }
        updatedUser.xp = nextXP;
        updatedUser.level = nextLevel;
        setUser(updatedUser);
      }
      return true;
    }
    return false;
  };

  const likePost = async (id: string) => {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_URL}/community/posts/${id}/like`, { method: 'POST' });
        if (res.ok) {
          const updatedPost = await res.json();
          setPosts(prev => prev.map(p => p.id === id ? updatedPost : p));
          return true;
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      setPosts(prev => prev.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
      return true;
    }
    return false;
  };

  const commentPost = async (postId: string, content: string) => {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_URL}/community/posts/${postId}/comment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content })
        });
        if (res.ok) {
          const updatedPost = await res.json();
          setPosts(prev => prev.map(p => p.id === postId ? updatedPost : p));
          return true;
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      const comment: Comment = {
        id: `c_${Date.now()}`,
        username: user?.username || 'EcoWarrior',
        content,
        timestamp: new Date().toISOString()
      };
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: [...p.comments, comment] } : p));
      return true;
    }
    return false;
  };

  const buyOffset = async (project: { name: string; cost: number; offset: number }) => {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_URL}/marketplace/purchase`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            projectName: project.name,
            costXP: project.cost,
            offsetKg: project.offset
          })
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          setTransactions(prev => [data.transaction, ...prev]);
          return { success: true, message: data.message };
        } else {
          const errData = await res.json();
          return { success: false, message: errData.error || 'Purchase failed' };
        }
      } catch (e) {
        return { success: false, message: 'Could not connect to API server' };
      }
    } else {
      // Client simulation
      if (!user || user.xp < project.cost) {
        return { success: false, message: `Insufficient XP. You need ${project.cost} XP but only have ${user?.xp || 0} XP.` };
      }

      const tx: OffsetTransaction = {
        id: `tx_${Date.now()}`,
        userId: user.id,
        projectName: project.name,
        costXP: project.cost,
        offsetKg: project.offset,
        timestamp: new Date().toISOString()
      };

      setTransactions(prev => [tx, ...prev]);
      const updatedUser = { ...user };
      updatedUser.xp -= project.cost;
      if (!updatedUser.badges.includes("Carbon Offseter")) {
        updatedUser.badges.push("Carbon Offseter");
      }
      setUser(updatedUser);
      return { success: true, message: `Purchased offset for ${project.name}! Neutered ${project.offset} kg CO2.` };
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      history,
      challenges,
      posts,
      transactions,
      loading,
      darkMode,
      activeReport,
      apiConnected,
      toggleTheme,
      fetchData,
      resetUserStats,
      submitCalculator,
      completeChallenge,
      claimQR,
      createPost,
      likePost,
      commentPost,
      buyOffset,
      setActiveReport
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
