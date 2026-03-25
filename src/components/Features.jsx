import { motion } from "framer-motion";
import { FiBarChart2, FiGift, FiHeart, FiShield } from "react-icons/fi";

const features = [
  {
    icon: <FiBarChart2 size={30} />,
    title: "Performance Analytics",
    desc: "Track your golf scores with visual insights and improve your game over time.",
  },
  {
    icon: <FiGift size={30} />,
    title: "Lucky Draw Rewards",
    desc: "Get a chance to win exciting rewards through our automated draw system.",
  },
  {
    icon: <FiHeart size={30} />,
    title: "Charity Contributions",
    desc: "Support meaningful causes by donating a portion of your subscription.",
  },
  {
    icon: <FiShield size={30} />,
    title: "Secure & Transparent",
    desc: "All transactions and selections are securely handled with full transparency.",
  },
];

const Features = () => {
  return (
    <section className="py-20 px-6 bg-black text-white">
      
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">
          Powerful Features 🚀
        </h2>
        <p className="text-white/60 mt-3">
          Everything you need in one platform
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg"
          >
            {/* Icon */}
            <div className="mb-4 text-purple-400">
              {feature.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold mb-2">
              {feature.title}
            </h3>

            {/* Description */}
            <p className="text-white/60 text-sm">
              {feature.desc}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default Features;