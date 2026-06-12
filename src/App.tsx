import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Users, Award, Trophy, Star, Zap, Brain, 
  Calendar, MessageCircle, TrendingUp, Target, 
  Home, User, Settings, LogOut, ChevronRight, Play, 
  Bell, Search, Menu, X, Sparkles, Rocket, Shield 
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

interface User {
  id: string;
  name: string;
  age: number;
  role: 'student' | 'parent' | 'tutor' | 'admin';
  avatar?: string;
  interests?: string[];
  dreamCareer?: string;
  level?: number;
  xp?: number;
  streak?: number;
  stars?: number;
  badges?: string[];
}

interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  progress: number;
  icon: React.ReactNode;
  xpReward: number;
}

interface Recommendation {
  skill: string;
  reason: string;
  ageGroup: string;
  confidence: number;
}

const tutors = [
  {
    id: 1,
    name: "Dr. Elena Voss",
    profession: "AI & Robotics Expert",
    experience: "15 years",
    teaches: "Artificial Intelligence, Machine Learning, Robotics",
    rating: 4.98,
    students: 1240,
    bio: "Former NASA researcher specializing in autonomous systems.",
    avatar: "https://picsum.photos/id/64/128/128"
  },
  {
    id: 2,
    name: "Marcus Chen",
    profession: "Creative Technologist",
    experience: "11 years",
    teaches: "UI/UX Design, Digital Art, Video Editing",
    rating: 4.92,
    students: 890,
    bio: "Award-winning designer who worked with Pixar and Adobe.",
    avatar: "https://picsum.photos/id/91/128/128"
  },
  {
    id: 3,
    name: "Priya Sharma",
    profession: "Entrepreneurship Coach",
    experience: "9 years",
    teaches: "Business Innovation, Financial Literacy, Leadership",
    rating: 4.95,
    students: 670,
    bio: "Serial founder of 3 edtech startups valued over $40M.",
    avatar: "https://picsum.photos/id/29/128/128"
  }
];

const skillsData: Skill[] = [
  { id: '1', name: 'AI Fundamentals', category: 'Tech', level: 3, progress: 65, icon: <Brain className="w-5 h-5" />, xpReward: 250 },
  { id: '2', name: 'Python Programming', category: 'Coding', level: 4, progress: 82, icon: <Code2 className="w-5 h-5" />, xpReward: 320 },
  { id: '3', name: 'Public Speaking', category: 'Soft Skills', level: 2, progress: 45, icon: <MessageCircle className="w-5 h-5" />, xpReward: 180 },
  { id: '4', name: 'UI/UX Design', category: 'Creative', level: 5, progress: 91, icon: <Sparkles className="w-5 h-5" />, xpReward: 410 },
  { id: '5', name: 'Robotics Basics', category: 'Tech', level: 1, progress: 28, icon: <Rocket className="w-5 h-5" />, xpReward: 150 },
];

function Code2(props: any) { return <svg {...props} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 4L2 8l4 4" /></svg>; }

const ageGroups = [
  { label: 'Playgroup (3-5)', range: '3-5' },
  { label: 'Primary (6-10)', range: '6-10' },
  { label: 'Middle School (11-14)', range: '11-14' },
  { label: 'High School (15-18)', range: '15-18' },
];

export default function FutureCraft() {
  const [currentView, setCurrentView] = useState<'home' | 'onboarding' | 'dashboard'>('home');
  const [selectedRole, setSelectedRole] = useState<'student' | 'parent' | 'tutor' | 'admin' | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [activeDashboard, setActiveDashboard] = useState<'student' | 'parent' | 'tutor' | 'admin'>('student');
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [onboardingData, setOnboardingData] = useState({
    name: '',
    age: 12,
    class: '7th Grade',
    interests: [] as string[],
    hobbies: '',
    favoriteSubjects: [] as string[],
    dreamCareer: '',
  });
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [showCommunity, setShowCommunity] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [aiResponses, setAiResponses] = useState<string[]>([
    "Based on your interest in robotics and creativity, I highly recommend starting with UI/UX Design combined with basic robotics programming.",
    "You've shown great improvement in coding. Try our new interactive Python simulator next week!",
    "Your consistency is outstanding. You've earned the 'Future Innovator' badge!"
  ]);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [progressData] = useState([65, 78, 92, 45, 81]);

  const interestsList = [
    'Robotics', 'Art & Design', 'Coding', 'Science', 'Music', 
    'Sports', 'Writing', 'Business', 'Space', 'Environment'
  ];

  const subjectsList = [
    'Mathematics', 'Science', 'English', 'History', 
    'Computer Science', 'Arts'
  ];

  const handleRoleSelect = (role: 'student' | 'parent' | 'tutor' | 'admin') => {
    setSelectedRole(role);
    if (role === 'student') {
      setCurrentView('onboarding');
    } else {
      // Simulate quick login for other roles
      const mockUser: User = {
        id: 'u1',
        name: role === 'parent' ? 'Sarah Patel' : role === 'tutor' ? 'Dr. Elena Voss' : 'Admin Nova',
        age: role === 'parent' ? 38 : 29,
        role: role,
        level: role === 'tutor' ? 42 : 18,
        xp: role === 'tutor' ? 12480 : 3420,
        streak: 17,
        stars: 124,
        badges: ['Visionary', 'Mentor', 'Innovator'],
      };
      setUser(mockUser);
      setActiveDashboard(role);
      setCurrentView('dashboard');
      toast.success(`Welcome to ${role.charAt(0).toUpperCase() + role.slice(1)} Dashboard`);
    }
  };

  const completeOnboarding = () => {
    const mockUser: User = {
      id: 'stu-3921',
      name: onboardingData.name || 'Alex Rivera',
      age: onboardingData.age,
      role: 'student',
      interests: onboardingData.interests,
      dreamCareer: onboardingData.dreamCareer,
      level: 12,
      xp: 2450,
      streak: 14,
      stars: 87,
      badges: ['Explorer', 'Code Ninja', 'Speaker'],
    };
    
    setUser(mockUser);
    setCurrentView('dashboard');
    setActiveDashboard('student');
    
    toast.success(`Welcome to FutureCraft, ${mockUser.name.split(' ')[0]}! Your personalized journey begins now.`);
    
    // Simulate AI recommendation
    setTimeout(() => {
      toast((t) => (
        <div className="bg-zinc-900 border border-cyan-400 text-white p-4 rounded-2xl max-w-xs shadow-2xl">
          <div className="flex items-center gap-3 mb-3">
            <Brain className="text-cyan-400" />
            <div className="font-semibold">AI Mentor Recommendation</div>
          </div>
          <div className="text-sm text-zinc-300">
            Based on your profile, I recommend focusing on <span className="text-emerald-400 font-medium">UI/UX Design</span> and <span className="text-violet-400 font-medium">Intro to Robotics</span>.
          </div>
          <button 
            onClick={() => toast.dismiss(t.id)}
            className="mt-4 px-5 py-2 bg-white text-black text-xs font-medium rounded-full hover:bg-zinc-200 transition-colors"
          >
            EXPLORE PATH
          </button>
        </div>
      ), { duration: 6500 });
    }, 800);
  };

  const updateOnboardingData = (key: string, value: any) => {
    setOnboardingData(prev => ({ ...prev, [key]: value }));
  };

  const toggleInterest = (interest: string) => {
    setOnboardingData(prev => {
      const current = prev.interests || [];
      if (current.includes(interest)) {
        return { ...prev, interests: current.filter(i => i !== interest) };
      } else {
        return { ...prev, interests: [...current, interest] };
      }
    });
  };

  const toggleSubject = (subject: string) => {
    setOnboardingData(prev => {
      const current = prev.favoriteSubjects || [];
      if (current.includes(subject)) {
        return { ...prev, favoriteSubjects: current.filter(s => s !== subject) };
      } else if (current.length < 3) {
        return { ...prev, favoriteSubjects: [...current, subject] };
      }
      return prev;
    });
  };

  const awardReward = (type: 'star' | 'trophy' | 'charm', skillName: string) => {
    if (!user) return;
    
    const newUser = { ...user };
    
    if (type === 'star') newUser.stars = (newUser.stars || 0) + 15;
    if (type === 'trophy') {
      if (!newUser.badges) newUser.badges = [];
      if (!newUser.badges.includes('Master')) newUser.badges.push('Master');
    }
    
    newUser.xp = (newUser.xp || 0) + 420;
    
    setUser(newUser);
    setCompletedTasks([...completedTasks, skillName]);
    
    const messages = [
      `Amazing! +15 Stars for completing ${skillName}`,
      `Trophy unlocked: Future Leader!`,
      `You've earned 420 XP and a Charm of Wisdom!`,
    ];
    
    toast.success(messages[Math.floor(Math.random() * messages.length)], {
      icon: type === 'star' ? '⭐' : type === 'trophy' ? '🏆' : '✨',
      style: {
        background: '#111827',
        color: '#a5f3fc',
        border: '1px solid #22d3ee',
      }
    });
  };

  const handleSkillComplete = (skill: Skill) => {
    if (completedTasks.includes(skill.name)) return;
    
    awardReward(Math.random() > 0.5 ? 'star' : 'trophy', skill.name);
    setSelectedSkill(null);
  };

  const renderHero = () => (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#05070f]">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(at_50%_30%,rgba(165,243,252,0.13)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(at_20%_70%,rgba(192,132,252,0.11)_0%,transparent_60%)]"></div>
      
      {/* Floating Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.15, 1],
          opacity: [0.6, 0.85, 0.6]
        }}
        transition={{ duration: 18, repeat: Infinity }}
        className="absolute top-20 left-20 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 0.9, 1.2],
          opacity: [0.4, 0.75, 0.4]
        }}
        transition={{ duration: 25, repeat: Infinity, delay: 4 }}
        className="absolute bottom-10 right-32 w-[32rem] h-[32rem] bg-violet-500/10 rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-2 px-5 py-1.5 rounded-3xl bg-white/5 border border-white/10 mb-8 backdrop-blur-xl"
        >
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          <span className="uppercase tracking-[3px] text-xs font-medium text-emerald-300">POWERED BY FUTURE AI</span>
        </motion.div>

        <h1 className="text-7xl md:text-[92px] font-bold tracking-tighter leading-none mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white via-cyan-100 to-zinc-400">
          FUTURECRAFT
        </h1>
        
        <p className="max-w-2xl mx-auto text-2xl text-zinc-400 font-light mb-12">
          The intelligent educational ecosystem that prepares every child for the careers of tomorrow
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => setCurrentView('onboarding')}
            className="group relative px-10 py-6 bg-white text-black font-semibold text-lg rounded-3xl flex items-center justify-center gap-3 overflow-hidden hover:shadow-2xl hover:shadow-cyan-500/30 transition-all"
          >
            <span>BEGIN YOUR JOURNEY</span>
            <Rocket className="group-active:rotate-45 transition-transform" />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => {
              setSelectedRole('student');
              setCurrentView('dashboard');
            }}
            className="px-10 py-6 border border-white/30 hover:border-white/60 text-white font-medium text-lg rounded-3xl flex items-center gap-3 backdrop-blur-xl transition-all"
          >
            EXPLORE DASHBOARDS
          </motion.button>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-md mx-auto text-left">
          {[
            { number: "92%", label: "Students improved skills in &lt; 3 months" },
            { number: "184k", label: "Future skills mastered" },
            { number: "4.98", label: "Average mentor rating" },
          ].map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl font-semibold text-white mb-1 tracking-tighter">{stat.number}</div>
              <div className="text-xs text-zinc-500 leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll prompt */}
      <motion.div 
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 flex flex-col items-center text-zinc-500 text-xs tracking-widest"
      >
        SCROLL TO EXPLORE
        <ChevronRight className="rotate-90 mt-3" />
      </motion.div>
    </div>
  );

  const renderOnboarding = () => {
    const steps = [
      // Step 1: Basic Info
      <div key="1" className="space-y-10">
        <div>
          <div className="text-cyan-400 text-sm font-mono tracking-[2px] mb-1">STEP 01 — PROFILE</div>
          <h2 className="text-5xl font-semibold tracking-tight mb-3">Tell us about your child</h2>
          <p className="text-zinc-400">The more we know, the better we can craft their unique future path.</p>
        </div>
        
        <div className="space-y-8">
          <div>
            <label className="block text-sm text-zinc-400 mb-2">CHILD'S NAME</label>
            <input 
              type="text" 
              value={onboardingData.name}
              onChange={(e) => updateOnboardingData('name', e.target.value)}
              placeholder="Alex Rivera"
              className="w-full bg-zinc-900 border border-zinc-700 focus:border-cyan-400 rounded-2xl px-6 py-5 text-xl placeholder:text-zinc-600 outline-none"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-zinc-400 mb-2">AGE</label>
              <input 
                type="number" 
                value={onboardingData.age}
                onChange={(e) => updateOnboardingData('age', parseInt(e.target.value))}
                className="w-full bg-zinc-900 border border-zinc-700 focus:border-cyan-400 rounded-2xl px-6 py-5 text-xl outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-2">CURRENT CLASS</label>
              <select 
                value={onboardingData.class}
                onChange={(e) => updateOnboardingData('class', e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 focus:border-cyan-400 rounded-2xl px-6 py-5 text-xl outline-none"
              >
                {['1st Grade','3rd Grade','5th Grade','7th Grade','9th Grade','11th Grade'].map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>,

      // Step 2: Interests
      <div key="2" className="space-y-10">
        <div>
          <div className="text-cyan-400 text-sm font-mono tracking-[2px] mb-1">STEP 02 — INTERESTS</div>
          <h2 className="text-5xl font-semibold tracking-tight mb-3">What sparks joy for them?</h2>
          <p className="text-zinc-400 max-w-sm">Select all that apply. This powers our AI recommendations.</p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {interestsList.map((interest, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.96 }}
              onClick={() => toggleInterest(interest)}
              className={`px-6 py-4 rounded-3xl text-left transition-all border flex items-center gap-3 text-sm font-medium ${
                (onboardingData.interests || []).includes(interest) 
                  ? 'bg-cyan-400 text-black border-cyan-400' 
                  : 'bg-zinc-900 border-zinc-700 hover:border-zinc-400'
              }`}
            >
              {interest}
            </motion.button>
          ))}
        </div>
      </div>,

      // Step 3: Dream + Subjects
      <div key="3" className="space-y-10">
        <div>
          <div className="text-cyan-400 text-sm font-mono tracking-[2px] mb-1">STEP 03 — FUTURE VISION</div>
          <h2 className="text-5xl font-semibold tracking-tight mb-3">What do they dream of becoming?</h2>
        </div>
        
        <input 
          type="text" 
          value={onboardingData.dreamCareer}
          onChange={(e) => updateOnboardingData('dreamCareer', e.target.value)}
          placeholder="e.g. AI Ethicist, Climate Architect, Game Designer..."
          className="w-full bg-zinc-900 border border-zinc-700 focus:border-cyan-400 rounded-3xl px-8 py-6 text-xl placeholder:text-zinc-500"
        />
        
        <div>
          <label className="block mb-4 text-zinc-400">Favorite subjects (select up to 3)</label>
          <div className="flex flex-wrap gap-3">
            {subjectsList.map((subject, index) => (
              <button 
                key={index}
                onClick={() => toggleSubject(subject)}
                className={`px-7 py-3 rounded-3xl text-sm transition-all border ${
                  (onboardingData.favoriteSubjects || []).includes(subject) 
                    ? 'bg-violet-500 border-violet-500 text-white' 
                    : 'border-zinc-700 hover:bg-zinc-900'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>
      </div>
    ];

    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full">
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
                <Sparkles className="text-black" />
              </div>
              <div>
                <div className="font-mono text-xs text-cyan-400">FUTURECRAFT ONBOARDING</div>
                <div className="text-3xl tracking-tighter font-semibold">Personalize the journey</div>
              </div>
            </div>
            
            <div className="flex gap-2">
              {[0,1,2].map(i => (
                <div 
                  key={i}
                  className={`h-1.5 w-8 rounded transition-all ${onboardingStep === i ? 'bg-white' : 'bg-white/20'}`}
                />
              ))}
            </div>
          </div>

          <div className="glass-card p-14 rounded-3xl border border-white/10">
            <AnimatePresence mode="wait">
              {steps[onboardingStep]}
            </AnimatePresence>
          </div>

          <div className="flex justify-between mt-8">
            <button 
              onClick={() => setOnboardingStep(Math.max(0, onboardingStep - 1))}
              className="px-8 py-4 text-sm font-medium flex items-center gap-2 disabled:opacity-40"
              disabled={onboardingStep === 0}
            >
              ← BACK
            </button>
            
            {onboardingStep < 2 ? (
              <button 
                onClick={() => setOnboardingStep(onboardingStep + 1)}
                className="bg-white text-black px-14 py-4 rounded-3xl flex items-center gap-3 font-semibold text-sm tracking-wider"
              >
                CONTINUE 
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button 
                onClick={completeOnboarding}
                className="bg-gradient-to-r from-cyan-400 to-violet-500 text-black px-14 py-4 rounded-3xl flex items-center gap-3 font-semibold text-sm tracking-wider shadow-xl shadow-cyan-500/40"
              >
                LAUNCH JOURNEY <Rocket className="w-4 h-4" />
              </button>
            )}
          </div>
          
          <div className="text-center text-xs text-zinc-500 mt-8">Your data is safe. AI recommendations are generated instantly.</div>
        </div>
      </div>
    );
  };

  const StudentDashboard = () => {
    if (!user) return null;
    
    return (
      <div className="flex h-screen overflow-hidden bg-zinc-950 text-white">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-black/60 border-r border-white/10 flex-shrink-0 transition-all duration-300 backdrop-blur-2xl flex flex-col`}>
          <div className="p-6 flex items-center gap-4 border-b border-white/10">
            <div className="w-11 h-11 bg-gradient-to-br from-fuchsia-400 to-cyan-400 rounded-2xl flex items-center justify-center flex-shrink-0">
              <span className="text-black font-bold text-3xl">FC</span>
            </div>
            {sidebarOpen && <div className="font-semibold tracking-tighter text-3xl">FutureCraft</div>}
          </div>
          
          <div className="px-3 py-8 flex-1 overflow-y-auto">
            {[
              { icon: Home, label: 'Home', id: 'home' },
              { icon: Target, label: 'Skill Tree', id: 'skills' },
              { icon: BookOpen, label: 'Roadmap', id: 'roadmap' },
              { icon: Trophy, label: 'Achievements', id: 'achievements' },
              { icon: Users, label: 'Community', action: () => setShowCommunity(true) },
              { icon: MessageCircle, label: 'AI Mentor', action: () => setShowHelp(true) },
            ].map((item, index) => (
              <div 
                key={index}
                onClick={item.action ? item.action : () => {}}
                className={`flex items-center gap-4 px-5 py-[17px] hover:bg-white/5 rounded-2xl cursor-pointer mb-1 transition-colors ${activeDashboard === 'student' && !item.action ? 'bg-white/10' : ''}`}
              >
                <item.icon className="w-5 h-5" />
                {sidebarOpen && <span className="font-medium">{item.label}</span>}
              </div>
            ))}
          </div>
          
          <div className="p-5 border-t border-white/10 mt-auto">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-zinc-800 rounded-2xl overflow-hidden">
                <img src="https://picsum.photos/id/64/64/64" alt="" className="object-cover" />
              </div>
              {sidebarOpen && (
                <div className="text-sm">
                  <div className="font-semibold">{user.name}</div>
                  <div className="text-emerald-400 text-xs">Level {user.level} • {user.streak} day streak 🔥</div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-auto">
          {/* Top Nav */}
          <div className="h-16 border-b border-white/10 bg-black/40 backdrop-blur-xl flex items-center px-8 justify-between z-20">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-3">
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div className="font-medium flex items-center gap-2 text-sm uppercase tracking-widest text-zinc-400">
                STUDENT DASHBOARD
                <div className="h-px w-6 bg-zinc-700" />
                <span className="text-emerald-400">LIVE</span>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center bg-zinc-900 rounded-3xl px-5 py-2 text-sm">
                <div className="px-4 border-r border-white/10">XP: <span className="font-mono text-emerald-400">{user.xp}</span></div>
                <div className="px-4 border-r border-white/10">⭐ {user.stars}</div>
                <div className="px-4">🔥 {user.streak}</div>
              </div>
              
              <div className="w-8 h-8 bg-amber-400 rounded-2xl flex items-center justify-center text-black text-xl font-bold relative">
                {user.level}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-mono">13</div>
              </div>
              
              <button onClick={() => setDarkMode(!darkMode)} className="text-zinc-400 hover:text-white">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="p-10">
            <div className="max-w-7xl mx-auto">
              {/* Welcome Header */}
              <div className="flex justify-between items-end mb-12">
                <div>
                  <div className="uppercase font-mono text-xs tracking-[1.5px] text-cyan-400">GOOD MORNING, EXPLORER</div>
                  <h1 className="text-6xl font-semibold tracking-tighter">Welcome back, {user.name.split(' ')[0]}.</h1>
                  <p className="text-zinc-400 mt-3 text-xl">Your personalized learning universe is ready.</p>
                </div>
                
                <div className="text-right">
                  <div className="text-xs text-zinc-400">CURRENT STREAK</div>
                  <div className="flex items-center gap-3 justify-end">
                    <div className="text-7xl font-light text-orange-400 tabular-nums">{user.streak}</div>
                    <div className="text-4xl">🔥</div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-12 gap-6">
                {/* Skill Tree / Progress Overview */}
                <div className="col-span-12 lg:col-span-7">
                  <div className="glass-card p-8 rounded-3xl mb-6">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <div className="font-semibold text-2xl">Interactive Skill Tree</div>
                        <div className="text-sm text-zinc-400">Unlock new branches by completing missions</div>
                      </div>
                      <div className="text-xs bg-white/5 px-4 py-2 rounded-3xl flex items-center gap-2">
                        <div className="w-2 h-2 bg-lime-400 rounded-full animate-ping"></div>
                        6 NEW PATHS AVAILABLE
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {skillsData.map(skill => (
                        <motion.div 
                          key={skill.id}
                          whileHover={{ y: -6, transition: { duration: 0.2 }}}
                          onClick={() => setSelectedSkill(skill)}
                          className="glass-card border border-white/10 p-6 rounded-3xl cursor-pointer group"
                        >
                          <div className="flex justify-between items-start mb-6">
                            <div className="text-4xl opacity-80 group-hover:scale-110 transition-transform">{skill.icon}</div>
                            <div className={`text-xs font-mono px-3 py-1 rounded-3xl ${skill.progress > 75 ? 'bg-emerald-400/10 text-emerald-400' : 'bg-amber-400/10 text-amber-400'}`}>
                              LV {skill.level}
                            </div>
                          </div>
                          
                          <div className="font-medium mb-1">{skill.name}</div>
                          <div className="text-xs text-zinc-400 mb-6">{skill.category}</div>
                          
                          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-1 bg-gradient-to-r from-cyan-400 to-violet-400 rounded-full transition-all" 
                              style={{ width: `${skill.progress}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-[10px] text-zinc-500 mt-1.5 font-mono">
                            <div>{skill.progress}%</div>
                            <div>+{skill.xpReward} XP</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Right Sidebar Panels */}
                <div className="col-span-12 lg:col-span-5 space-y-6">
                  {/* AI Mentor Card */}
                  <div className="glass-card p-8 rounded-3xl h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="text-4xl">🧠</div>
                      <div>
                        <div className="font-semibold">Nova • Your AI Guide</div>
                        <div className="text-xs text-emerald-400">Always learning from you</div>
                      </div>
                    </div>
                    
                    <div className="space-y-6 flex-1">
                      {aiResponses.map((response, idx) => (
                        <div key={idx} className="text-sm leading-relaxed text-zinc-300 bg-black/30 p-5 rounded-2xl border-l-2 border-cyan-400">
                          {response}
                        </div>
                      ))}
                    </div>
                    
                    <button 
                      onClick={() => setShowHelp(true)}
                      className="mt-6 w-full py-4 bg-white text-black rounded-3xl flex items-center justify-center gap-2 text-sm font-semibold"
                    >
                      ASK NOVA ANYTHING <Sparkles className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {/* Leaderboard Snapshot */}
                  <div className="glass-card p-7 rounded-3xl">
                    <div className="flex justify-between mb-6 items-baseline">
                      <div className="font-medium">Global Leaderboard</div>
                      <div className="text-xs text-zinc-400 cursor-pointer hover:text-white">VIEW ALL →</div>
                    </div>
                    
                    {[
                      { name: "Mia Torres", school: "Tokyo Academy", score: "18420" },
                      { name: "Liam Dubois", school: "Paris STEM", score: "17290" },
                      { name: "You", school: "Your School", score: user.xp + "" },
                    ].map((entry, i) => (
                      <div key={i} className={`flex justify-between py-4 border-b border-white/5 last:border-none items-center ${entry.name === "You" ? 'text-cyan-300' : ''}`}>
                        <div className="flex items-center gap-4">
                          <div className="font-mono text-xs w-5 opacity-60">#{i+1}</div>
                          <div>{entry.name}</div>
                        </div>
                        <div className="font-mono text-sm">{entry.score} XP</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Progress Overview */}
                <div className="col-span-12">
                  <div className="glass-card p-8 rounded-3xl">
                    <div className="flex items-center justify-between mb-8">
                      <div className="text-xl font-semibold flex items-center gap-2">
                        <TrendingUp className="text-cyan-400" /> Growth This Month
                      </div>
                      <select className="bg-transparent text-xs border border-white/30 rounded-full px-5 py-2 text-zinc-400">
                        <option>LAST 30 DAYS</option>
                      </select>
                    </div>
                    
                    <div className="h-72 flex items-end gap-3">
                      {progressData.map((val, i) => (
                        <div key={i} className="flex-1 flex flex-col-reverse h-full gap-1 items-center">
                          <div 
                            className="w-full bg-gradient-to-t from-cyan-400 to-violet-400 rounded-t transition-all"
                            style={{ height: `${val}%` }}
                          />
                          <div className="text-[10px] text-center text-zinc-500 mt-4 font-medium">W{i+1}</div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-4 gap-6 mt-12 text-center">
                      {[
                        { label: 'ATTENDANCE', value: '97%', color: 'emerald' },
                        { label: 'AVG SCORE', value: '91', color: 'cyan' },
                        { label: 'TASKS DONE', value: '28', color: 'violet' },
                        { label: 'BADGES EARNED', value: '9', color: 'amber' },
                      ].map((item, index) => (
                        <div key={index}>
                          <div className={`text-5xl font-light text-${item.color}-400`}>{item.value}</div>
                          <div className="text-xs tracking-widest text-zinc-400 mt-1">{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Skill Modal */}
        <AnimatePresence>
          {selectedSkill && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[100] flex items-center justify-center p-6" onClick={() => setSelectedSkill(null)}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.88, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                className="max-w-lg w-full glass-card p-10 rounded-3xl"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex justify-center mb-6 text-6xl">{selectedSkill.icon}</div>
                
                <div className="text-center">
                  <div className="text-4xl font-semibold mb-1">{selectedSkill.name}</div>
                  <div className="text-cyan-400 text-sm font-mono mb-8">{selectedSkill.category} • REWARDS {selectedSkill.xpReward}XP</div>
                </div>
                
                <div className="mb-8">
                  <div className="flex justify-between text-xs mb-3 text-zinc-400">
                    <div>PROGRESS</div>
                    <div>{selectedSkill.progress}% COMPLETE</div>
                  </div>
                  <div className="h-2 bg-white/10 rounded-3xl">
                    <div className="bg-white h-2 rounded-3xl w-[83%]" />
                  </div>
                </div>
                
                <div className="text-sm text-zinc-400 mb-10">
                  Completing this module unlocks advanced concepts in {selectedSkill.name.toLowerCase()}. 
                  Recommended for ages {user.age - 1}—{user.age + 4}.
                </div>
                
                <div className="flex gap-4">
                  <button 
                    onClick={() => setSelectedSkill(null)}
                    className="flex-1 py-6 text-sm border border-white/30 hover:bg-white/5 rounded-3xl"
                  >
                    MAYBE LATER
                  </button>
                  <button 
                    onClick={() => handleSkillComplete(selectedSkill)}
                    className="flex-1 py-6 bg-white text-black font-semibold rounded-3xl flex items-center justify-center gap-2 hover:bg-emerald-300"
                  >
                    COMPLETE MODULE 
                    <Trophy className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="text-center text-[10px] text-zinc-500 mt-8">Your mentor is watching. Be consistent.</div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const ParentDashboard = () => (
    <div className="min-h-screen bg-zinc-950 p-8 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="uppercase text-xs font-medium tracking-widest text-violet-400">PARENT PORTAL</div>
            <h1 className="text-6xl font-bold tracking-tighter">Alex Rivera’s Growth</h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-xs text-emerald-400">Last synced moments ago</div>
              <div className="font-mono text-xs">OCT 18 • 11:42</div>
            </div>
            <div className="bg-white/10 text-xs px-5 py-4 rounded-3xl flex items-center gap-2">
              <Shield className="text-emerald-400" /> SAFE MODE ENABLED
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {/* Child Overview */}
          <div className="col-span-12 lg:col-span-4 glass-card p-8 rounded-3xl">
            <div className="flex items-center gap-x-5 mb-10">
              <img src="https://picsum.photos/id/64/120/120" className="w-20 h-20 object-cover rounded-3xl" alt="" />
              <div>
                <div className="text-3xl font-semibold">Alex Rivera</div>
                <div className="flex items-center gap-2 text-sm text-emerald-400">
                  <div className="bg-emerald-400/10 px-3 py-0.5 rounded">12 years old</div>
                  <div>7th Grade</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <div className="text-xs text-zinc-400 mb-4">STRENGTHS</div>
                <div className="flex flex-wrap gap-2">
                  {['Creative Design', 'Logical Reasoning', 'Verbal Fluency'].map(s => (
                    <div key={s} className="bg-white/5 text-xs px-5 py-3 rounded-3xl">{s}</div>
                  ))}
                </div>
              </div>
              
              <div>
                <div className="text-xs text-zinc-400 mb-4">AREAS TO IMPROVE</div>
                <div className="flex flex-wrap gap-2">
                  {['Time Management', 'Advanced Algebra'].map(s => (
                    <div key={s} className="bg-rose-400/10 text-rose-400 text-xs px-5 py-3 rounded-3xl">{s}</div>
                  ))}
                </div>
              </div>
            </div>
            
            <button className="mt-12 w-full py-5 border border-dashed border-white/30 text-xs tracking-widest hover:bg-white/5 rounded-3xl">MESSAGE TUTOR</button>
          </div>
          
          {/* Charts and Analytics */}
          <div className="col-span-12 lg:col-span-8">
            <div className="glass-card p-8 rounded-3xl mb-6">
              <div className="flex justify-between">
                <div className="font-semibold text-lg">Progress Over Time</div>
                <div className="flex gap-6 text-xs">
                  <div className="flex items-center gap-2"><div className="w-3 h-px bg-cyan-400"></div> OVERALL</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-px bg-violet-400"></div> CODING</div>
                </div>
              </div>
              <div className="h-80 flex items-end gap-2 mt-8">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className="flex-1 flex flex-col-reverse gap-px">
                    <div className="h-4 bg-cyan-400/70 rounded" />
                    <div className="h-7 bg-violet-400/80 rounded" />
                    <div className="h-14 bg-white/90 rounded" />
                    <div className="h-20 bg-white rounded" />
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="glass-card p-8 rounded-3xl">
                <div className="font-medium mb-6 flex items-center gap-2">
                  <Award className="text-amber-400" /> Recent Achievements
                </div>
                <div className="flex gap-8">
                  <div className="text-center">
                    <div className="text-6xl mb-1">🏆</div>
                    <div className="text-xs text-amber-400">ROBOTICS CHAMP</div>
                  </div>
                  <div className="text-center">
                    <div className="text-6xl mb-1">⭐</div>
                    <div className="text-xs text-cyan-400">7 DAY STREAK</div>
                  </div>
                </div>
              </div>
              
              <div className="glass-card p-8 rounded-3xl flex flex-col">
                <div>Tutor Feedback</div>
                <div className="mt-auto text-sm text-zinc-400 leading-relaxed">
                  “Alex has an incredible eye for visual systems. His latest UI prototype for a smart garden was one of the most creative I’ve seen from a 7th grader.”
                </div>
                <div className="text-xs mt-8 text-violet-400">— Dr. Elena Voss, 2 days ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const TutorDashboard = () => (
    <div className="min-h-screen bg-zinc-950 p-8 text-white">
      <div className="max-w-screen-2xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <span className="font-mono text-xs bg-white/5 px-4 py-2 rounded-3xl">TUTOR DASHBOARD</span>
            <h2 className="text-5xl font-semibold tracking-tight mt-3">Good morning, Dr. Voss</h2>
          </div>
          
          <div className="flex items-center gap-3">
            {tutors.slice(0, 1).map(t => (
              <img key={t.id} src={t.avatar} className="w-9 h-9 rounded-2xl" />
            ))}
            <div>
              <div className="text-sm font-medium">Elena Voss</div>
              <div className="text-[10px] text-emerald-400 -mt-0.5">4.98 • ONLINE</div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {/* Active Students */}
          <div className="col-span-12 lg:col-span-7 glass-card rounded-3xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="font-semibold text-xl">My Students • 14 active</div>
              <button className="text-xs border border-white/30 px-6 py-3 rounded-3xl">SCHEDULE LIVE CLASS</button>
            </div>
            
            <div className="space-y-4">
              {[
                { name: "Alex Rivera", progress: 87, last: "Yesterday", avatar: "https://picsum.photos/id/64/48/48" },
                { name: "Priya Kapoor", progress: 64, last: "Oct 12", avatar: "https://picsum.photos/id/201/48/48" },
                { name: "Noah Kim", progress: 95, last: "3 hrs ago", avatar: "https://picsum.photos/id/29/48/48" },
              ].map((student, index) => (
                <div key={index} className="flex items-center gap-5 bg-black/30 hover:bg-white/5 p-4 rounded-3xl group">
                  <img src={student.avatar} className="w-11 h-11 rounded-2xl" />
                  <div className="flex-1">
                    <div className="font-medium">{student.name}</div>
                    <div className="text-xs text-zinc-400">Last activity: {student.last}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-emerald-400 font-medium">PROGRESS</div>
                    <div className="text-4xl font-light text-white/90">{student.progress}</div>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 px-7 py-3.5 bg-white text-black text-xs font-medium rounded-3xl">MESSAGE</button>
                </div>
              ))}
            </div>
          </div>
          
          {/* Tutor Profile and Upcoming */}
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <div className="glass-card p-8 rounded-3xl">
              <div className="uppercase tracking-widest text-xs mb-6 text-zinc-400">THIS WEEK'S CLASSES</div>
              
              {[
                { time: "Tomorrow 4:30pm", title: "UI/UX for Ages 11-14", count: "14 students" },
                { time: "Fri 10am", title: "Intro to Robotics", count: "9 students" },
              ].map((cls, index) => (
                <div key={index} className="border border-white/10 rounded-3xl p-6 mb-4 last:mb-0">
                  <div className="text-xs text-zinc-400">{cls.time}</div>
                  <div className="font-medium text-lg mt-1">{cls.title}</div>
                  <div className="text-xs text-emerald-400 mt-6">{cls.count}</div>
                </div>
              ))}
            </div>
            
            <div className="glass-card p-8 rounded-3xl text-sm">
              <div className="font-medium mb-5">Expertise</div>
              <div className="flex flex-wrap gap-2">
                {["AI Ethics", "Generative Design", "Autonomous Systems", "Prompt Engineering"].map(tag => (
                  <div key={tag} className="bg-white/5 px-5 py-2 text-xs rounded-3xl">{tag}</div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="col-span-12 glass-card p-8 rounded-3xl flex items-center justify-between">
            <div className="flex items-center gap-16">
              <div>
                <div className="text-xs text-zinc-500">STUDENTS TAUGHT</div>
                <div className="text-[72px] font-light tracking-tighter text-white">1,487</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">AVG RATING</div>
                <div className="text-[72px] font-light tracking-tighter text-white">4.97</div>
              </div>
            </div>
            
            <div className="-mt-8">
              <div className="text-xs text-right mb-3 text-zinc-400">RATINGS THIS MONTH</div>
              <div className="flex gap-1">
                {Array(5).fill(0).map((_, i) => (
                  <div key={i} className="text-4xl">★</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AdminDashboard = () => (
    <div className="p-8 bg-zinc-950 text-white min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-6xl font-bold tracking-tighter mb-2">Platform Control Center</h1>
        <div className="text-zinc-400 mb-16">Real-time metrics • 184,291 learners worldwide</div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Active Users", value: "14,291", change: "+18%" },
            { label: "Skills Mastered", value: "92k", change: "+41%" },
            { label: "Live Sessions", value: "83", change: "NOW" },
            { label: "Avg Session", value: "41m", change: "↑ 9m" },
          ].map((metric, index) => (
            <div key={index} className="glass-card p-8 rounded-3xl">
              <div className="text-xs uppercase tracking-widest text-zinc-400">{metric.label}</div>
              <div className="text-[56px] font-light mt-3 mb-1 tracking-tighter">{metric.value}</div>
              <div className="text-emerald-400 text-sm">{metric.change}</div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 glass-card p-8 rounded-3xl text-sm">
          <div className="font-medium mb-6 border-b border-white/10 pb-6">RECENT ACTIVITY</div>
          <div className="space-y-6">
            {["Alex Rivera just completed Robotics 101", "Priya completed her 30 day streak", "New tutor Marcus Chen joined the network"].map((text, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="font-mono text-xs bg-white/5 px-4 py-3 rounded-3xl shrink-0">JUST NOW</div>
                <div>{text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const CommunityHub = () => (
    <div className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center p-6" onClick={() => setShowCommunity(false)}>
      <div onClick={e => e.stopPropagation()} className="max-w-4xl w-full bg-zinc-900 rounded-3xl overflow-hidden">
        <div className="px-8 py-6 border-b border-white/10 flex items-center justify-between">
          <div className="font-semibold flex items-center gap-3">
            <Users /> Student Community Hub
          </div>
          <button onClick={() => setShowCommunity(false)} className="text-zinc-400 hover:text-white">
            <X />
          </button>
        </div>
        
        <div className="p-8 grid grid-cols-12 gap-8">
          <div className="col-span-7">
            <div className="uppercase text-xs mb-4 text-zinc-400">LIVE CHALLENGES</div>
            
            <div className="space-y-4">
              {[
                { title: "Build a Mars Habitat in 3D", participants: 124, reward: "500 XP + Exclusive Badge" },
                { title: "Design an App to Fight Climate Change", participants: 87, reward: "Trophy + Shoutout" },
              ].map((challenge, i) => (
                <div key={i} className="border border-white/10 p-6 rounded-3xl hover:border-cyan-400/60 transition-colors group">
                  <div className="flex justify-between">
                    <div className="font-medium text-xl group-hover:text-cyan-300">{challenge.title}</div>
                    <div className="text-xs px-6 py-3 bg-white/5 rounded-3xl self-start">JOIN</div>
                  </div>
                  <div className="flex justify-between text-xs mt-8 text-zinc-400">
                    <div>{challenge.participants} participating</div>
                    <div className="text-emerald-400">{challenge.reward}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="col-span-5 bg-black/70 rounded-3xl p-6 text-xs">
            <div className="font-medium mb-6 text-cyan-400">GLOBAL CHAT (moderated)</div>
            <div className="h-72 overflow-auto space-y-6 text-zinc-300">
              <div><span className="text-violet-400">@sophia_ux</span> Anyone tried the new prompt engineering course? Mind blowing.</div>
              <div><span className="text-amber-400">@kai_robotics</span> Just finished building my first drone. Took me 9 days. Who wants the code?</div>
              <div className="opacity-40">Mia joined the conversation</div>
            </div>
            
            <div className="mt-6 flex">
              <input 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && chatMessage.trim()) {
                    toast.success("Message sent to community (moderated)");
                    setChatMessage('');
                  }
                }}
                placeholder="Share something positive or ask a question..." 
                className="flex-1 bg-zinc-950 border border-white/10 focus:border-cyan-400 rounded-l-3xl px-6 py-4 text-sm outline-none"
              />
              <button onClick={() => {
                if (chatMessage.trim()) {
                  toast.success("Message sent to community (moderated)");
                  setChatMessage('');
                }
              }} className="bg-white text-black px-8 rounded-r-3xl text-sm font-medium">SEND</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const HelpCenter = () => (
    <div className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center p-6" onClick={() => setShowHelp(false)}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg w-full glass-card rounded-3xl p-8"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <div className="font-semibold text-3xl flex items-center gap-4">
            <Brain className="text-cyan-400" /> Nova
          </div>
          <button onClick={() => setShowHelp(false)}><X /></button>
        </div>
        
        <div className="my-8 text-sm text-zinc-300 leading-relaxed">
          Hi there! I'm Nova, an AI companion designed to help students, parents, and tutors get the most out of FutureCraft. What can I help you with today?
        </div>
        
        <div className="space-y-3 text-xs">
          {[
            "How do I unlock the next branch in my skill tree?",
            "What skills should a 13 year old focus on for a future in climate tech?",
            "Can you explain how streak bonuses work?",
            "Show me examples of successful student projects",
          ].map(q => (
            <div key={q} onClick={() => {
              toast("Nova is thinking...", { icon: '🧠' });
              setTimeout(() => toast.success("That's a great question! Our team is preparing a detailed answer."), 1400);
            }} className="bg-white/5 hover:bg-white/10 px-6 py-4 rounded-3xl cursor-pointer transition-colors">
              {q}
            </div>
          ))}
        </div>
        
        <div className="mt-8 flex gap-2">
          <input 
            type="text" 
            value={chatMessage} 
            onChange={e => setChatMessage(e.target.value)}
            placeholder="Ask anything..." 
            className="flex-1 bg-zinc-900 border border-white/10 px-6 rounded-3xl py-5 text-sm placeholder:text-zinc-500 focus:outline-none"
            onKeyDown={(e) => {
              if (e.key === "Enter" && chatMessage) {
                toast.success("Thank you. Nova will reply shortly.");
                setChatMessage("");
                setShowHelp(false);
              }
            }}
          />
          <button onClick={() => {
            if (chatMessage) {
              toast.success("Thank you. Nova will reply shortly.");
              setChatMessage("");
              setShowHelp(false);
            }
          }} className="bg-white text-black px-8 rounded-3xl text-sm font-semibold">SEND</button>
        </div>
      </motion.div>
    </div>
  );

  const renderDashboard = () => {
    switch (activeDashboard) {
      case 'student':
        return <StudentDashboard />;
      case 'parent':
        return <ParentDashboard />;
      case 'tutor':
        return <TutorDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <StudentDashboard />;
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <Toaster position="top-center" />
      
      {currentView === 'home' && (
        <>
          {renderHero()}
          
          {/* Features Section */}
          <div className="bg-zinc-950 py-24 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "For Students",
                    description: "Personalized roadmaps, skill trees, live AI mentors, gamified progress and a thriving global community.",
                    icon: <Target className="w-8 h-8 text-cyan-400" />
                  },
                  {
                    title: "For Parents",
                    description: "Real-time analytics, growth reports, direct tutor communication, behavioral insights and future recommendations.",
                    icon: <Users className="w-8 h-8 text-violet-400" />
                  },
                  {
                    title: "For Educators",
                    description: "Manage cohorts, upload interactive assignments, conduct live virtual classes, view performance dashboards.",
                    icon: <BookOpen className="w-8 h-8 text-rose-400" />
                  }
                ].map((feature, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card p-10 rounded-3xl group"
                  >
                    <div className="mb-8 transition-transform group-hover:-rotate-6">{feature.icon}</div>
                    <div className="font-semibold text-3xl mb-4 tracking-tight">{feature.title}</div>
                    <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Age Based Guidance */}
          <div className="bg-black py-20">
            <div className="max-w-5xl mx-auto px-6">
              <div className="text-center mb-16">
                <div className="inline text-xs border border-white/30 px-6 py-3 rounded-3xl">AGE GUIDED PATHWAYS</div>
                <h3 className="text-6xl font-semibold tracking-tighter mt-6">Future skills by age</h3>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {ageGroups.map((group, index) => (
                  <div key={index} className="glass-card p-8 rounded-3xl border border-white/5 hover:border-white/30 transition-all">
                    <div className="font-mono text-xs text-zinc-400 mb-6">{group.range}</div>
                    <div className="font-semibold text-2xl mb-8 tracking-tight">{group.label}</div>
                    
                    <ul className="space-y-6 text-sm">
                      {index === 0 && (
                        <>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Creative play with robots</li>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Basic storytelling + sequencing</li>
                        </>
                      )}
                      {index === 1 && (
                        <>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Visual block coding</li>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Simple electronics</li>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Intro to digital art</li>
                        </>
                      )}
                      {index === 2 && (
                        <>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Python, HTML + CSS</li>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Public speaking workshops</li>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Financial literacy basics</li>
                        </>
                      )}
                      {index === 3 && (
                        <>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Full stack development</li>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Machine learning concepts</li>
                          <li className="flex items-start gap-3"><Star className="mt-1 w-4 h-4 text-amber-400" />Startup simulation</li>
                        </>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Featured Tutors */}
          <div className="py-20 bg-zinc-950 border-t border-b border-white/10">
            <div className="max-w-6xl mx-auto px-6">
              <div className="flex justify-between items-baseline mb-10">
                <div>
                  <div className="text-xs text-violet-400 tracking-widest">WORLD CLASS EDUCATORS</div>
                  <div className="text-5xl font-semibold tracking-tighter">Meet your future mentors</div>
                </div>
                <button onClick={() => {
                  setSelectedRole('tutor');
                  setCurrentView('dashboard');
                }} className="text-sm flex items-center gap-2 hover:text-cyan-400">
                  BROWSE ALL TUTORS <ChevronRight />
                </button>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {tutors.map(tutor => (
                  <div key={tutor.id} className="glass-card p-8 rounded-3xl group">
                    <img src={tutor.avatar} className="w-20 h-20 rounded-2xl mb-6" />
                    <div className="font-semibold text-2xl">{tutor.name}</div>
                    <div className="text-xs text-emerald-400 mb-6">{tutor.profession}</div>
                    
                    <div className="text-sm text-zinc-400 mb-8 line-clamp-3">
                      {tutor.bio}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        Teaches:<br />
                        <span className="text-white font-medium">{tutor.teaches}</span>
                      </div>
                      <div className="text-right">
                        {tutor.rating} ★<br />
                        <span className="text-zinc-400">({tutor.students} students)</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-black py-16 flex justify-center border-t border-white/10">
            <button 
              onClick={() => setCurrentView('onboarding')}
              className="px-16 py-7 text-xl border border-white/30 hover:bg-white hover:text-black transition-all rounded-3xl font-medium flex items-center gap-4"
            >
              START FREE ONBOARDING
              <span className="text-2xl">→</span>
            </button>
          </div>
        </>
      )}
      
      {currentView === 'onboarding' && renderOnboarding()}
      
      {currentView === 'dashboard' && (
        <>
          {renderDashboard()}
          
          {/* Role Switcher (floating) */}
          <div className="fixed bottom-8 right-8 bg-zinc-900 border border-white/10 shadow-2xl rounded-3xl p-2 flex z-[110]">
            {(['student','parent','tutor','admin'] as const).map(role => (
              <button 
                key={role}
                onClick={() => {
                  setActiveDashboard(role);
                  if (role !== 'student' && !user) {
                    const mock: User = {
                      id: role,
                      name: role === 'parent' ? "Sarah Patel" : role === 'tutor' ? "Dr. Elena Voss" : "Nova Admin",
                      age: 34,
                      role: role,
                      level: 22,
                      xp: 8740,
                      streak: 22,
                      stars: 231,
                      badges: ["Mentor", "Expert"]
                    };
                    setUser(mock);
                  }
                  toast(`Switched to ${role} view`);
                }}
                className={`px-6 py-3 text-xs font-medium rounded-3xl transition-all ${activeDashboard === role ? 'bg-white text-black shadow-inner' : 'hover:bg-white/10'}`}
              >
                {role.toUpperCase()}
              </button>
            ))}
          </div>
        </>
      )}
      
      {showCommunity && <CommunityHub />}
      {showHelp && <HelpCenter />}
      
      {/* Footer on homepage only */}
      {currentView === 'home' && (
        <footer className="bg-black text-zinc-500 py-20 text-xs border-t border-white/5">
          <div className="max-w-6xl mx-auto px-8 grid grid-cols-2 md:grid-cols-5 gap-y-12">
            <div>
              <div className="text-white font-semibold text-xl mb-8">FutureCraft</div>
              <div className="leading-loose">© 2026<br />All rights reserved.<br />Made with cosmic energy.</div>
            </div>
            <div className="space-y-4">
              <div className="font-medium text-white mb-4">PLATFORM</div>
              <div>Student</div>
              <div>Parent</div>
              <div>Tutor</div>
              <div>Enterprise</div>
            </div>
            <div className="space-y-4">
              <div className="font-medium text-white mb-4">EXPLORE</div>
              <div>Skill Trees</div>
              <div>AI Mentor</div>
              <div>Community</div>
              <div>Success Stories</div>
            </div>
            <div className="space-y-4">
              <div className="font-medium text-white mb-4">RESOURCES</div>
              <div>Help Center</div>
              <div>Blog</div>
              <div>Research</div>
              <div>Careers</div>
            </div>
            <div>
              <div className="font-medium text-white mb-6">TRUSTED BY PARENTS AT</div>
              <div className="flex flex-wrap gap-x-8 gap-y-5 text-lg opacity-30">
                <div>MIT</div>
                <div>STANFORD</div>
                <div>OXFORD</div>
                <div>TSINGHUA</div>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
