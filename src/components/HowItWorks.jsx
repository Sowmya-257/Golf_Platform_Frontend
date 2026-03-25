import { motion } from "framer-motion";
import { FiTrendingUp, FiCreditCard, FiHeart, FiGift } from "react-icons/fi";

const steps = [
  {
    icon: <FiTrendingUp size={28} />,
    title: "Track Your Game",
    desc: "Add your golf scores and monitor your performance with analytics.",
  },
  {
    icon: <FiCreditCard size={28} />,
    title: "Subscribe",
    desc: "Join the platform to unlock lucky draws and premium features.",
  },
  {
    icon: <FiHeart size={28} />,
    title: "Support a Charity",
    desc: "Choose a charity and donate a portion of your contribution.",
  },
  {
    icon: <FiGift size={28} />,
    title: "Win Rewards",
    desc: "Participate in lucky draws and win exciting rewards 🎉",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white" id="how-it-works">
      
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">
          How It Works ⚡
        </h2>
        <p className="text-white/60 mt-3">
          Simple steps to play, support, and win
        </p>
      </div>

      {/* Steps */}
      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ y: -8 }}
            className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:shadow-lg hover:shadow-purple-500/10 transition"
          >
            {/* Icon */}
            <div className="mb-4 text-green-400">
              {step.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold mb-2">
              {step.title}
            </h3>

            {/* Desc */}
            <p className="text-white/60 text-sm">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default HowItWorks;