import { FiGithub, FiLinkedin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">

        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold">
            Golf<span className="text-green-400">Pro</span>
          </h1>
          <p className="text-white/50 mt-3 text-sm">
            Play smart, support causes, and win rewards.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <div className="flex flex-col gap-2 text-white/60 text-sm">
            <a href="/" className="hover:text-white">Home</a>
            <a href="/dashboard" className="hover:text-white">Dashboard</a>
            <a href="/charities" className="hover:text-white">Charities</a>
          </div>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-semibold mb-3">Connect</h3>
          <div className="flex gap-4 text-white/70">
            <a
              href="https://github.com"
              target="_blank"
              className="hover:text-white text-xl"
            >
              <FiGithub />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="hover:text-white text-xl"
            >
              <FiLinkedin />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 text-center py-4 text-white/40 text-sm">
        © {new Date().getFullYear()} GolfPro. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;