import { useState } from "react";
import { registerUser } from "../services/api";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiUserPlus } from "react-icons/fi";
import toast from "react-hot-toast";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) {
      return toast.error("All fields are required");
    }

    setLoading(true);
    const res = await registerUser(form);

    if (res.success) {
      toast.success("Account Created. Welcome to the Elite.");
      navigate("/login");
    } else {
      toast.error(res.message || "Registration failed");
    }
    setLoading(false);
  };

  return (
    <div className="flex h-screen w-full bg-[#0a0a0b] text-white font-sans overflow-hidden">
      
      {/* LEFT SIDE: THE VIBE (Swapped Image) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?q=80&w=2076&auto=format&fit=crop" 
          alt="Golf Action" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        
        <div className="absolute top-16 left-16 z-20">
           <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="h-1 w-8 bg-emerald-500 rounded-full" />
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-400">Join the Club</span>
          </motion.div>
          <h1 className="text-7xl font-black leading-[0.85] tracking-tighter uppercase italic">
            Define your <br /> 
            <span className="text-emerald-500">Legacy.</span>
          </h1>
        </div>

        <div className="absolute bottom-16 left-16 z-20 max-w-sm">
          <p className="text-slate-400 font-medium leading-relaxed italic">
            "Golf is a game of coordination, rhythm, and grace; precision over power."
          </p>
        </div>
      </div>

      {/* RIGHT SIDE: THE FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 relative bg-[#0a0a0b]">
        {/* Subtle radial glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 blur-[120px] pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-sm"
        >
          {/* Header */}
          <div className="mb-10">
            <div className="w-14 h-14 bg-[#16161a] border border-white/10 rounded-2xl flex items-center justify-center mb-6 text-emerald-400 shadow-xl">
              <FiUserPlus className="text-2xl" />
            </div>
            <h2 className="text-4xl font-black tracking-tight uppercase italic">Get Started</h2>
            <p className="text-slate-500 font-medium mt-2">Create your elite player profile today.</p>
          </div>

          <div className="space-y-5">
            {/* Name */}
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Full Name</label>
              <input
                type="text"
                placeholder="Tiger Woods"
                className="w-full bg-[#16161a] border border-white/5 p-4 rounded-xl outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all text-sm font-medium placeholder:text-slate-700"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Email Address</label>
              <input
                type="email"
                placeholder="tiger@pro.com"
                className="w-full bg-[#16161a] border border-white/5 p-4 rounded-xl outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all text-sm font-medium placeholder:text-slate-700"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Secure Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-[#16161a] border border-white/5 p-4 rounded-xl outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all text-sm font-medium placeholder:text-slate-700"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <motion.button
              whileHover={{ y: -2, boxShadow: "0 20px 40px rgba(16,185,129,0.15)" }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRegister}
              disabled={loading}
              className="w-full bg-emerald-500 text-black py-5 rounded-xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 mt-8 hover:bg-emerald-400 transition-all"
            >
              {loading ? "Creating Profile..." : <>Create Account <FiArrowRight strokeWidth={3} /></>}
            </motion.button>
          </div>

          <div className="mt-10 text-center border-t border-white/5 pt-8">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              Already have an account? 
              <button 
                onClick={() => navigate("/login")}
                className="text-white ml-2 hover:text-emerald-500 transition-all underline decoration-emerald-500/30 underline-offset-8"
              >
                Sign In
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;