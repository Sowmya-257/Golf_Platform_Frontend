import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white text-center">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-lg"
      >
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-4">
          Ready to Play & Win? 🎯
        </h2>

        {/* Subtext */}
        <p className="text-white/60 mb-8">
          Track your performance, support charities, and win exciting rewards.
        </p>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/register")}
          className="bg-gradient-to-r from-purple-500 to-indigo-500 px-8 py-3 rounded-xl font-semibold shadow-lg shadow-purple-500/20"
        >
          Get Started 🚀
        </motion.button>
      </motion.div>

    </section>
  );
};

export default CTA;