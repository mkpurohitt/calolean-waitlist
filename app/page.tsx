"use client";

import { useState } from "react";
import { db } from "../lib/firebase"; 
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { motion, Variants } from "framer-motion";
import { Camera, Brain, LineChart, Search, Bookmark, Calendar, CheckCircle2, Leaf, Target, Ban, Sprout, Dumbbell, Activity, ArrowUpCircle } from "lucide-react";

// Animation presets with explicit Variants typing
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function WaitlistPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleJoinWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      await addDoc(collection(db, "waitlist"), {
        email: email,
        joinedAt: serverTimestamp(),
      });
      setStatus("success");
      setMessage("You're on the list! Keep an eye on your inbox.");
      setEmail("");
    } catch (error) {
      const code = (error as { code?: string })?.code;
      // Log the Firebase error code so failures are diagnosable from the
      // browser console. "permission-denied" almost always means the
      // Firestore security rules are blocking the write (see firestore.rules).
      console.error("Error adding to waitlist:", code ?? "unknown", error);
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION (Split Background) */}
      <section className="relative h-[100svh] flex flex-col items-center justify-center overflow-hidden">
        {/* Split Background - Stacks vertically on mobile, side-by-side on desktop */}
        <div className="absolute inset-0 flex flex-col md:flex-row w-full h-full">
          <div 
            className="w-full md:w-1/2 h-1/2 md:h-full bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop')" }}
          />
          <div 
            className="w-full md:w-1/2 h-1/2 md:h-full bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')" }}
          />
        </div>
        
        {/* Dark Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-black/60 md:bg-black/50" />

        {/* Logo - Fixed Top Left */}
        <div className="absolute top-0 w-full p-6 md:p-8 z-20 flex justify-center md:justify-start">
          <div>
            <span className="text-3xl font-extrabold text-white">calo</span>
            <span className="text-3xl font-extrabold text-[#b3ff00]">lean</span>
          </div>
        </div>

        {/* Hero Content */}
        <motion.div 
          className="relative z-10 flex flex-col items-center text-center max-w-4xl px-4 mt-12 md:mt-20"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight mb-4 md:mb-6 leading-tight">
            The Future of Personal <br className="hidden md:block" /> Health is Coming.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 md:mb-10 max-w-lg md:max-w-full">
            Join the waitlist for calolean today and be the first to experience it.
          </p>

          <form 
            onSubmit={handleJoinWaitlist} 
            className="w-full max-w-lg flex flex-col sm:flex-row bg-white/10 sm:bg-white p-1 rounded-3xl sm:rounded-full shadow-2xl backdrop-blur-sm sm:backdrop-blur-none"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-t-3xl sm:rounded-l-full sm:rounded-tr-none text-slate-900 focus:outline-none placeholder:text-gray-500 bg-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "loading" || status === "success"}
            />
            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className="bg-[#b3ff00] hover:bg-[#9ee000] text-slate-900 font-bold px-10 py-4 rounded-b-3xl sm:rounded-r-full sm:rounded-bl-none transition-colors duration-200 disabled:opacity-70 mt-1 sm:mt-0"
            >
              {status === "loading" ? "Joining..." : "Join"}
            </button>
          </form>
          {message && (
            <p className={`mt-4 text-sm font-medium ${status === "success" ? "text-[#b3ff00]" : "text-red-400"}`}>
              {message}
            </p>
          )}
        </motion.div>
      </section>

      {/* 2. AI PHOTO NUTRITION SECTION */}
      <motion.section 
        className="py-20 md:py-32 px-4 md:px-6 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeInUp} className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[#1a2b3c]">AI Photo Nutrition And Tracking Feature</h2>
            <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">Instantly analyze your meals and track macros with a single photo.</p>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
            {/* Mockup Image Area */}
            <motion.div variants={fadeInUp} className="flex-1 bg-slate-100 rounded-[2rem] p-6 md:p-8 w-full min-h-[300px] md:min-h-[400px] flex items-center justify-center relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2000&auto=format&fit=crop" 
                  alt="Healthy Bowl" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
                <div className="relative z-10 bg-slate-800 text-white p-5 md:p-6 rounded-2xl shadow-xl w-full max-w-[260px] backdrop-blur-md bg-opacity-90">
                  <h4 className="font-bold mb-4 text-sm md:text-base">Salmon & Quinoa Bowl</h4>
                  <div className="space-y-3 text-xs md:text-sm">
                    <div>Protein: 35g <div className="h-2 bg-gray-600 rounded mt-1"><div className="h-full bg-[#b3ff00] w-[80%] rounded"></div></div></div>
                    <div>Carbs: 40g <div className="h-2 bg-gray-600 rounded mt-1"><div className="h-full bg-[#b3ff00] w-[60%] rounded"></div></div></div>
                    <div>Fat: 18g <div className="h-2 bg-gray-600 rounded mt-1"><div className="h-full bg-[#b3ff00] w-[40%] rounded"></div></div></div>
                  </div>
                </div>
            </motion.div>

            {/* Steps Area */}
            <div className="flex-1 space-y-4 md:space-y-6 w-full">
              {[
                { icon: Camera, title: "1. Snap a Photo", desc: "Simply capture your meal with your phone camera. No manual entry needed." },
                { icon: Brain, title: "2. AI Analyzes", desc: "Our advanced computer vision identifies ingredients and calculates nutritional data instantly." },
                { icon: LineChart, title: "3. Track & Optimize", desc: "Review your macros, calories, and get personalized recommendations to hit your goals." }
              ].map((step, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="bg-white p-5 md:p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 flex gap-4 md:gap-6 items-start">
                  <div className="bg-[#f4fce3] p-3 rounded-xl text-[#6bb300] shrink-0"><step.icon size={20} className="md:w-6 md:h-6" /></div>
                  <div>
                    <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">{step.title}</h3>
                    <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. AI GYM FORM ANALYSIS SECTION */}
      <motion.section 
        className="py-20 md:py-32 px-4 md:px-6 bg-[#0f172a] text-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16 items-center">
          <motion.div variants={fadeInUp} className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight">AI Gym Form <br className="hidden md:block"/>Analysis</h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Prevent injury and maximize your results with real-time, AI-powered feedback on your exercise form. Our advanced computer vision technology analyzes your movement to ensure perfect execution every time.
            </p>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="flex-1 relative rounded-[2rem] overflow-hidden border border-slate-700 shadow-2xl w-full">
            <img 
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop" 
              alt="Gym Squat" 
              className="w-full h-[300px] md:h-auto object-cover opacity-70"
            />
            {/* Overlay UI elements simulating the skeleton tracker */}
            <div className="absolute top-[20%] left-[10%] md:left-[20%] bg-green-500/20 text-green-400 text-[10px] md:text-xs px-2 md:px-3 py-1 rounded-full border border-green-500/50 backdrop-blur-sm flex items-center gap-1 md:gap-2">
              <CheckCircle2 size={10} className="md:w-3 md:h-3" /> Knees aligned
            </div>
            <div className="absolute top-[15%] md:top-[20%] right-[10%] md:right-[20%] bg-green-500/20 text-green-400 text-[10px] md:text-xs px-2 md:px-3 py-1 rounded-full border border-green-500/50 backdrop-blur-sm flex items-center gap-1 md:gap-2">
              <CheckCircle2 size={10} className="md:w-3 md:h-3" /> Back straight
            </div>
            <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6">
              <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-[#b3ff00]" 
                  initial={{ width: "0%" }} 
                  whileInView={{ width: "65%" }} 
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
              </div>
              <p className="text-center text-[10px] md:text-xs mt-2 text-[#b3ff00]">Analysis in progress...</p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 4. MUSCLE EXERCISES LIBRARY SECTION (UPDATED 2-COLUMN LAYOUT) */}
      <motion.section 
        className="py-20 md:py-32 px-4 md:px-6 bg-slate-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
      >
        <div className="max-w-6xl mx-auto text-center mb-10 md:mb-16">
          <motion.div variants={fadeInUp}>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1a2b3c]">Muscle Exercises Library and Tracker</h2>
          </motion.div>
        </div>

        {/* Changed from 3 columns to 2 columns, removing the middle panel */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          
          {/* Panel 1: Explore Exercises */}
          <motion.div variants={fadeInUp} className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl md:text-2xl font-bold text-center mb-6">Explore Exercises</h3>
            <div className="relative mb-6">
              <Search className="absolute left-4 top-3 text-gray-400" size={18} />
              <input type="text" placeholder="Search exercises..." className="w-full bg-slate-50 border border-slate-100 rounded-full py-2.5 pl-12 pr-4 text-sm outline-none" disabled/>
            </div>
            <div className="flex gap-2 justify-center mb-8 flex-wrap">
              {['Chest', 'Back', 'Legs', 'Arms', 'Core'].map((tag, i) => (
                <span 
                  key={tag} 
                  className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                    i === 0 ? 'bg-slate-600 text-white' : 'bg-white border border-gray-200 text-slate-600'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
            
            {/* The 4 Exercise Cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'Bench Press', icon: Dumbbell },
                { name: 'Squats', icon: Activity },
                { name: 'Deadlift', icon: Dumbbell },
                { name: 'Pull-ups', icon: ArrowUpCircle }
              ].map((ex) => (
                <div key={ex.name} className="bg-white border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] rounded-2xl p-4 text-center relative flex flex-col items-center">
                  <Bookmark className="absolute top-3 right-3 text-[#1a5d3a]" size={16} />
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-3 text-slate-700">
                     <ex.icon size={24} />
                  </div>
                  <p className="font-bold text-sm mb-3 text-[#1a2b3c]">{ex.name}</p>
                  <button className="w-full py-1.5 rounded-full border border-gray-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                    View Guide
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Panel 2: Track Your Progress */}
          <motion.div variants={fadeInUp} className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl md:text-2xl font-bold text-center mb-8">Track Your Progress</h3>
            <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
              <h4 className="font-bold text-sm md:text-base flex items-center gap-2"><Calendar size={18}/> Calendar</h4>
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-bold text-[#6bb300] text-base">✓ Squats</span><br/>
                  <span className="text-xs text-gray-400">3 sets, 10 reps</span>
                </div>
                <span className="text-[#6bb300] font-medium text-sm">Done</span>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-700 text-base">Leg Press</span><br/>
                  <span className="text-xs text-gray-400">3 sets, 12 reps</span>
                </div>
                <span className="text-gray-400 text-sm">In progress</span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </motion.section>

      {/* 5. PREMIUM SHOP SECTION */}
      <motion.section 
        className="py-20 md:py-32 px-4 md:px-6 bg-[#f8fafc]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
      >
        <div className="max-w-6xl mx-auto text-center mb-10 md:mb-16">
          <motion.div variants={fadeInUp}>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1a2b3c] mb-4">Affordable High-Quality Protien Products</h2>
            <p className="text-gray-500 text-base md:text-lg">No extra calories, no additives, tasty and zero sugar.</p>
          </motion.div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Leaf, title: "Zero Additives", desc: "Pure ingredients with no fillers or preservatives." },
            { icon: Target, title: "No Extra Calories", desc: "Supports lean muscle growth without excess energy." },
            { icon: Ban, title: "Zero Sugar", desc: "Naturally sweetened for a clean, guilt-free taste." },
            { icon: Sprout, title: "Pure Plant Based", desc: "Derived entirely from high-quality plant sources." }
          ].map((feature, idx) => (
            <motion.div key={idx} variants={fadeInUp} className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-slate-50 rounded-full mb-6 flex items-center justify-center text-slate-700 group-hover:scale-110 group-hover:bg-[#f4fce3] group-hover:text-[#6bb300] transition-all duration-300">
                <feature.icon size={40} strokeWidth={1.5} />
              </div>
              <h4 className="font-bold text-lg md:text-xl leading-tight mb-3 text-[#1a2b3c]">{feature.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-[#0f172a] text-slate-500 py-8 text-center text-xs md:text-sm">
        <p>&copy; {new Date().getFullYear()} calolean. All rights reserved.</p>
      </footer>
    </div>
  );
}