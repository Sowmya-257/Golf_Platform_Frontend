import { motion } from "framer-motion";
import { FiArrowRight, FiPlayCircle, FiShield, FiTrendingUp, FiGlobe } from "react-icons/fi";
import { useNavigate } from "react-router-dom";



const Hero = () => {
    const navigate = useNavigate();
  return (
    // We keep the bg-black but use "Starlight" effects to make content pop
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      
      {/* --- PURE VISUAL POP --- */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary Glow: This creates the "Floor" for the text to sit on */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-emerald-500/20 blur-[150px] rounded-full" />
        
        {/* Subtle Grid: Makes the black background look like a "Surface" */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
        
        {/* Floating Badge - High Visibility */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-10 backdrop-blur-xl"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-black tracking-[0.3em] uppercase text-emerald-400">
            Season 2026 Live
          </span>
        </motion.div>

        {/* Heading: Using pure white and emerald for maximum contrast */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-9xl font-black leading-[0.85] tracking-tighter uppercase italic text-white"
        >
          Play <span className="text-emerald-400 shadow-emerald-500/50">Golf.</span><br />
          Track <span className="text-white/40">Scores.</span><br />
          <span className="relative">
            Win Big.
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute -bottom-2 left-0 h-2 bg-emerald-500 rounded-full"
            />
          </span>
        </motion.h1>

        {/* Subheading: Clean slate-300 for readability against black */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12 text-lg md:text-2xl text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed"
        >
          The premier destination for the modern golfer. Analytics, 
          exclusive draws, and impact-driven charity.
        </motion.p>

        {/* CTA Buttons: No black backgrounds here */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-14 flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button 
            onClick={() => navigate("/register")}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(16,185,129,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-emerald-500 text-[#08080a] px-12 py-6 rounded-2xl font-black text-xl flex items-center gap-3 transition-all"
            >
            Get Started
            <FiArrowRight strokeWidth={3} />
          </motion.button>

          <motion.button 
            onClick={() => {
                document
                .getElementById("how-it-works")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            className="px-12 py-6 rounded-2xl font-bold text-xl flex items-center gap-3 border-2 border-white text-white transition-all"
            >
            <FiPlayCircle />
            Learn More
            </motion.button>
        </motion.div>

        {/* Stats Section: Using White and Emerald only */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-32 grid grid-cols-2 md:grid-cols-3 gap-12 border-t border-white/10 pt-16 max-w-5xl mx-auto"
        >
          {[
            { label: "Players", val: "10K+", icon: <FiGlobe /> },
            { label: "Donations", val: "₹5L+", icon: <FiShield /> },
            { label: "Draws", val: "Weekly", icon: <FiTrendingUp /> }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className="text-emerald-400 text-2xl mb-2 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-4xl font-black tracking-tighter text-white">
                {stat.val}
              </div>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.4em] mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;