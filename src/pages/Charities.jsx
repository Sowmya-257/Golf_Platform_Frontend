import { useEffect, useState } from "react";
import { getCharities, selectCharity } from "../services/api";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiCheck, FiX, FiPieChart, FiTrash2, FiTarget } from "react-icons/fi";
import toast from "react-hot-toast";

const CharityList = () => {
  const [charities, setCharities] = useState([]);
  const [selectedList, setSelectedList] = useState([]);
  const [percInput, setPercInput] = useState("");
  const [activePrompt, setActivePrompt] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const res = await getCharities();
      if (res.success) setCharities(res.data);
    };
    fetchData();
    const saved = JSON.parse(localStorage.getItem("selectedCharities") || "[]");
    setSelectedList(saved);
  }, []);

  const totalAllocated = selectedList.reduce((acc, curr) => acc + curr.percent, 0);

  const handleConfirmSelect = async (id) => {
    const percentage = parseInt(percInput);
    if (!percInput || isNaN(percentage) || percentage < 10 || percentage > 99) {
      toast.error("Enter a number between 10-99");
      return;
    }
    if (totalAllocated + percentage > 100) {
      toast.error(`Limit exceeded. Only ${100 - totalAllocated}% remaining.`);
      return;
    }

    const res = await selectCharity({ charityId: id, percentage });
    if (res.success) {
      const newList = [...selectedList, { id, percent: percentage }];
      setSelectedList(newList);
      localStorage.setItem("selectedCharities", JSON.stringify(newList));
      setActivePrompt(null);
      setPercInput("");
      toast.success("Allocation added");
    }
  };

  const removeCharity = (id) => {
    const newList = selectedList.filter(item => item.id !== id);
    setSelectedList(newList);
    localStorage.setItem("selectedCharities", JSON.stringify(newList));
    toast.error("Removed from portfolio");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white p-6 md:p-12 font-sans relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 mb-4">
              <div className="h-1 w-10 bg-emerald-500 rounded-full" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">Impact Strategy</span>
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase italic leading-none">
              Your <span className="text-emerald-500">Portfolio</span>
            </h1>
            <p className="text-slate-500 font-medium mt-4 max-w-md">
              Distribute your platform contributions across elite global causes. Precision in every percentage.
            </p>
          </div>

          {/* Allocation Power Card */}
          <div className="bg-[#111114]/80 backdrop-blur-xl border border-white/5 p-6 rounded-[2.5rem] flex items-center gap-6 min-w-[320px] shadow-2xl shadow-emerald-500/5">
            <div className="relative flex items-center justify-center">
              <FiPieChart className="text-emerald-400 text-2xl absolute" />
              <svg className="w-16 h-16 transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/5" />
                <motion.circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" 
                  strokeDasharray={175.9} strokeDashoffset={175.9 - (175.9 * totalAllocated) / 100}
                  strokeLinecap="round" className="text-emerald-500" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Allocation Power</p>
              <h3 className="text-3xl font-black italic">{totalAllocated}%<span className="text-slate-700 text-lg">/100</span></h3>
            </div>
          </div>
        </div>

        {/* CHARITY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {charities.map((c) => {
            const selection = selectedList.find(item => item.id === c._id);
            const isSelected = !!selection;
            const isPrompting = activePrompt === c._id;

            return (
              <motion.div key={c._id} whileHover={{ y: -8 }} className={`relative group rounded-[3rem] overflow-hidden border transition-all duration-500 ${isSelected ? 'bg-[#111114] border-emerald-500/30' : 'bg-[#111114]/40 border-white/5'}`}>
                
                {/* Image & Badge */}
                <div className="h-56 relative overflow-hidden">
                  <img src={c.image} alt={c.name} className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${isSelected ? 'opacity-60' : 'opacity-30 grayscale group-hover:grayscale-0'}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent" />
                  
                  {isSelected && (
                    <div className="absolute top-6 left-6 bg-emerald-500 text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                      {selection.percent}% Assigned
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-8 pt-2">
                  <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tight">{c.name}</h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 h-10 overflow-hidden line-clamp-2">
                    {c.description}
                  </p>

                  <AnimatePresence mode="wait">
                    {isPrompting ? (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex gap-2">
                        <div className="relative flex-1">
                          <input autoFocus type="number" placeholder="1-99" value={percInput} onChange={(e) => setPercInput(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 outline-none focus:border-emerald-500 text-white font-black" />
                          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-600 font-bold">%</span>
                        </div>
                        <button onClick={() => handleConfirmSelect(c._id)} className="bg-emerald-500 text-black px-6 rounded-2xl hover:bg-emerald-400 transition-colors">
                          <FiCheck strokeWidth={3} />
                        </button>
                        <button onClick={() => setActivePrompt(null)} className="bg-white/5 text-slate-500 px-4 rounded-2xl hover:text-white"><FiX /></button>
                      </motion.div>
                    ) : (
                      <button
                        onClick={() => isSelected ? removeCharity(c._id) : setActivePrompt(c._id)}
                        className={`w-full py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all ${
                          isSelected 
                          ? "bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white" 
                          : "bg-white text-black hover:bg-emerald-500 shadow-xl shadow-white/5"
                        }`}
                      >
                        {isSelected ? <>Remove Impact <FiTrash2 /></> : <>Assign Portfolio <FiPlus /></>}
                      </button>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CharityList;