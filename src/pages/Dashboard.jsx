import { useEffect, useState } from "react";
import { getScores, addScore } from "../services/api";
import ScoreChart from "../components/ScoreChart";
import CharityList from "../components/CharityList";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { FiTrendingUp, FiTarget, FiActivity, FiCreditCard, FiPlay, FiPlus, FiArrowLeft } from "react-icons/fi";



const Dashboard = () => {
  const [scores, setScores] = useState([]);
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

    useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
    }, []);

    useEffect(() => {
    const interval = setInterval(() => {
        const updatedUser = JSON.parse(localStorage.getItem("user"));
        setUser(updatedUser);
    }, 1000);

    return () => clearInterval(interval);
    }, []);

  const handleSubscribe = async () => {
    setLoading(true);
    const loadingToast = toast.loading("Redirecting to payment...");
    if (user?.subscriptionStatus === "active") {
        return toast.error("Already subscribed");
    }
    try {

      const token = localStorage.getItem("token");
      const res = await fetch("https://golf-platform-4x85.onrender.com/api/subscription/create", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ plan: "monthly" }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error("Subscription failed ❌");
      }
    } catch (err) {
      toast.error("Something went wrong ❌");
    } finally {
      toast.dismiss(loadingToast);
      setLoading(false);
    }
  };

  const runDraw = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("https://golf-platform-4x85.onrender.com/api/draw/run", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Winning Numbers: ${data.numbers.join(", ")}`, { duration: 5000 });
      } else {
        toast.error("Draw failed ❌");
      }
    } catch {
      toast.error("Error running draw ❌");
    }
  };

  const fetchScores = async () => {
    const res = await getScores();
    if (res.success) setScores(res.data);
  };

  useEffect(() => {
    fetchScores();
  }, []);

  const handleAdd = async () => {
  if (!value) return toast.error("Enter score!");

  const num = Number(value);

  if (num < 1 || num > 45) {
    return toast.error("Score must be between 1 and 45");
  }

  await addScore({
    value: num,
    date: new Date().toISOString().split("T")[0],
  });

  setValue("");
  toast.success("Score added 🎯");
  fetchScores();
};

  const total = scores.length;
  const avg = total > 0 ? (scores.reduce((sum, s) => sum + s.value, 0) / total).toFixed(1) : 0;
  const best = total > 0 ? Math.max(...scores.map((s) => s.value)) : 0;

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans selection:bg-purple-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-8">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-400 to-slate-600">
              Player Dashboard
            </h1>
            <p className="text-slate-500 mt-2 font-medium tracking-wide">Welcome back, Pro Golfer ⛳️</p>
          </motion.div>

          <div className="flex items-center gap-4">

            <motion.button
                whileHover={{ scale: 1.02, translateY: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.href = "/"}
                className="flex items-center gap-2 bg-white/10 px-5 py-3 rounded-2xl font-semibold border border-white/10 hover:bg-white/20 transition"
            >
                <FiArrowLeft className="text-lg" />
                Back
            </motion.button>


           <motion.button
  whileHover={{ scale: user?.subscriptionStatus === "active" ? 1 : 1.02, translateY: -2 }}
  whileTap={{ scale: user?.subscriptionStatus === "active" ? 1 : 0.98 }}
  onClick={handleSubscribe}
  disabled={user?.subscriptionStatus === "active"} // ✅ IMPORTANT
  className={`group relative flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all
    ${
      user?.subscriptionStatus === "active"
        ? "bg-green-600 text-white cursor-not-allowed"
        : "bg-white text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
    }`}
>
  <FiCreditCard className="text-lg group-hover:rotate-12 transition-transform" />

  {loading
    ? "Processing..."
    : user?.subscriptionStatus === "active"
    ? "Subscribed"
    : "Upgrade Pro"}
</motion.button>

            <motion.button
              whileHover={{ scale: 1.02, translateY: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={runDraw}
              className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-600 px-6 py-3 rounded-2xl font-bold shadow-lg shadow-orange-900/20"
            >
              <FiPlay className="fill-current" />
              Run Draw
            </motion.button>
          </div>
        </header>

        <main className="grid grid-cols-12 gap-6">
          {/* Stats Grid */}
          <section className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Recent Games", value: total, icon: <FiActivity />, color: "text-blue-400" },
              { title: "Avg Performance", value: avg, icon: <FiTrendingUp />, color: "text-purple-400" },
              { title: "Personal Best", value: best, icon: <FiTarget />, color: "text-emerald-400" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0f0f0f] border border-white/5 p-6 rounded-3xl relative overflow-hidden group hover:border-white/20 transition-colors"
              >
                <div className={`text-2xl ${stat.color} mb-4 bg-white/5 w-12 h-12 flex items-center justify-center rounded-xl`}>
                  {stat.icon}
                </div>
                <h3 className="text-slate-400 font-medium">{stat.title}</h3>
                <p className="text-4xl font-bold mt-1 tracking-tighter">{stat.value}</p>
                <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                   {stat.icon}
                </div>
              </motion.div>
            ))}
          </section>

          {/* Chart Section */}
          <section className="col-span-12 lg:col-span-8 bg-[#0f0f0f] border border-white/5 p-6 rounded-3xl shadow-2xl">
            <div className="flex items-center justify-between mb-8">
               <h2 className="text-xl font-bold flex items-center gap-2">
                 <span className="w-2 h-8 bg-purple-500 rounded-full" />
                 Analytics Overview
               </h2>
            </div>
            <div className="h-[350px] w-full">
              <ScoreChart scores={scores} />
            </div>
          </section>

          {/* Add Score Section */}
          <section className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <FiPlus className="text-purple-400" /> Log New Score
              </h2>
              <input
                type="number"
                placeholder="00"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full text-5xl font-bold bg-transparent border-b-2 border-white/10 focus:border-purple-500 outline-none pb-4 mb-8 transition-colors placeholder:text-white/5"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAdd}
                className="w-full bg-purple-600 hover:bg-purple-500 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-purple-900/40 transition-all"
              >
                Save Score
              </motion.button>
            </div>

            {/* Recent Scores Mini List */}
            <div className="bg-[#0f0f0f] border border-white/5 p-6 rounded-3xl flex-grow overflow-hidden">
               <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Recent Entries</h3>
               <div className="space-y-3 max-h-[220px] overflow-y-auto custom-scrollbar">
                  <AnimatePresence>
                    {scores.slice(-5).reverse().map((score, index) => (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={index}
                        className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5"
                      >
                        <span className="text-slate-400 text-sm">{score.date}</span>
                        <span className="text-xl font-bold text-emerald-400">{score.value}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
               </div>
            </div>
          </section>

          {/* Charity List Section */}
          <section className="col-span-12 mt-8">
            <div className="bg-[#0f0f0f] border border-white/5 p-8 rounded-[2rem]">
               <CharityList />
            </div>
          </section>
        </main>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #222; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default Dashboard;