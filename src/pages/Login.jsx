import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import toast from "react-hot-toast";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!form.email || !form.password) return toast.error("Required fields missing");
    setLoading(true);
    const res = await loginUser(form);
    if (res.success) {
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.data));
      toast.success("Identity Verified");
      navigate("/dashboard");
    } else {
      toast.error(res.message || "Auth Error");
    }
    setLoading(false);
  };

  return (
    <div className="flex h-screen w-full bg-[#0a0a0b] text-white font-sans overflow-hidden">
      
      {/* LEFT SIDE: HIGH-IMPACT VISUAL */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2070&auto=format&fit=crop" 
          alt="Golf Course" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        
        <div className="absolute bottom-16 left-16 z-20 max-w-md">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="h-1 w-12 bg-emerald-500 rounded-full" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-emerald-400">Elite Access</span>
          </motion.div>
          <h1 className="text-6xl font-black leading-none tracking-tighter uppercase italic">
            Focus on the <br /> 
            <span className="text-emerald-500">Long Game.</span>
          </h1>
          <p className="mt-6 text-slate-300 font-medium leading-relaxed opacity-70">
            Log in to track your progression, enter seasonal draws, and view your performance analytics in real-time.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE: MINIMALIST FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 relative">
        {/* Subtle background glow to prevent "flatness" */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/5 blur-[100px] pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm"
        >
          {/* Brand Logo/Mark */}
          <div className="mb-12">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/20">
              <FiCheck className="text-black text-2xl stroke-[3]" />
            </div>
            <h2 className="text-3xl font-black tracking-tight uppercase">Welcome Back</h2>
            <p className="text-slate-500 font-medium mt-1">Please enter your credentials.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Email Address</label>
              <input
                type="email"
                placeholder="name@company.com"
                className="w-full bg-[#16161a] border border-white/5 p-4 rounded-xl outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all text-sm font-medium"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Password</label>
                <button className="text-[10px] font-black uppercase tracking-widest text-emerald-500 hover:text-emerald-400 transition-colors">Forgot?</button>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-[#16161a] border border-white/5 p-4 rounded-xl outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all text-sm font-medium"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-emerald-500 text-black py-4 rounded-xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 mt-8 shadow-xl shadow-emerald-500/10 hover:bg-emerald-400 transition-colors"
            >
              {loading ? "Authenticating..." : <>Sign In <FiArrowRight /></>}
            </motion.button>
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              New to the platform? 
              <button 
                onClick={() => navigate("/register")}
                className="text-white ml-2 hover:text-emerald-500 transition-colors underline decoration-emerald-500/50 underline-offset-4"
              >
                Create Account
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;