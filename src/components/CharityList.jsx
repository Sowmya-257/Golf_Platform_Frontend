import { useEffect, useState } from "react";
import { getCharities, selectCharity } from "../services/api";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiHeart, FiPlus, FiCheck, FiX, FiPieChart } from "react-icons/fi";
import toast from "react-hot-toast";

const CharityList = () => {
  const [charities, setCharities] = useState([]);
  // selected is now an array: [{ id: '123', percent: 20 }]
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

  // Calculate total % already assigned
  const totalAllocated = selectedList.reduce((acc, curr) => acc + curr.percent, 0);

  const handleConfirmSelect = async (id) => {
    const percentage = parseInt(percInput);

    // ❌ Validation: Number only, 1-99
    if (!percInput || isNaN(percentage) || percentage < 1 || percentage > 99) {
      toast.error("Enter a whole number between 1 and 99");
      return;
    }

    // ❌ Validation: Prevent exceeding 100% total
    if (totalAllocated + percentage > 100) {
      toast.error(`Limit exceeded. You only have ${100 - totalAllocated}% left to assign.`);
      return;
    }

    const res = await selectCharity({ charityId: id, percentage });

    if (res.success) {
      const newList = [...selectedList, { id, percent: percentage }];
      setSelectedList(newList);
      localStorage.setItem("selectedCharities", JSON.stringify(newList));
      
      setActivePrompt(null);
      setPercInput("");
      toast.success("Cause added to your portfolio");
    }
  };

  const removeCharity = (id) => {
    const newList = selectedList.filter(item => item.id !== id);
    setSelectedList(newList);
    localStorage.setItem("selectedCharities", JSON.stringify(newList));
    toast.success("Cause removed");
  };

  return (
    <div className="mt-16 px-4">
      {/* Header & Allocation Tracker */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tighter uppercase italic text-white">
            Impact <span className="text-emerald-400">Portfolio</span>
          </h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-2">
            Distribute your support across multiple causes
          </p>
        </div>

        <div className="bg-[#111114] border border-white/5 p-4 rounded-2xl flex items-center gap-4">
          <FiPieChart className="text-emerald-400 text-xl" />
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Allocated</p>
            <p className={`text-xl font-black ${totalAllocated > 100 ? 'text-red-500' : 'text-white'}`}>
              {totalAllocated}% <span className="text-slate-700 text-sm">/ 100%</span>
            </p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {charities.slice(0, 6).map((c) => {
          const selection = selectedList.find(item => item.id === c._id);
          const isSelected = !!selection;
          const isPrompting = activePrompt === c._id;

          return (
            <motion.div
              key={c._id}
              className={`relative overflow-hidden rounded-[2.5rem] border transition-all duration-500 ${
                isSelected 
                ? "bg-emerald-500/5 border-emerald-500/40" 
                : "bg-[#111114] border-white/5 hover:border-white/10"
              }`}
            >
              <div className="h-40 w-full relative">
                <img src={c.image} alt={c.name} className={`h-full w-full object-cover ${isSelected ? 'opacity-40' : 'opacity-20'}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111114] to-transparent" />
              </div>

              <div className="p-8 pt-0 -mt-8 relative">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-black uppercase italic">{c.name}</h3>
                  {isSelected && (
                    <span className="bg-emerald-500 text-black text-[10px] font-black px-2 py-1 rounded-lg">
                      {selection.percent}%
                    </span>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {isPrompting ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 mt-4">
                      <input
                        type="number"
                        placeholder="1-99"
                        value={percInput}
                        onChange={(e) => setPercInput(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 text-white font-bold"
                      />
                      <button 
                        onClick={() => handleConfirmSelect(c._id)}
                        className="bg-emerald-500 text-black px-4 rounded-xl font-bold"
                      >
                        <FiCheck />
                      </button>
                      <button onClick={() => setActivePrompt(null)} className="text-slate-500 px-2">
                        <FiX />
                      </button>
                    </motion.div>
                  ) : (
                    <button
                      onClick={() => isSelected ? removeCharity(c._id) : setActivePrompt(c._id)}
                      className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 mt-4 transition-all ${
                        isSelected 
                        ? "bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white" 
                        : "bg-white text-black hover:bg-emerald-500"
                      }`}
                    >
                      {isSelected ? "Remove Cause" : "Add to Portfolio"}
                      {!isSelected && <FiPlus />}
                    </button>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default CharityList;