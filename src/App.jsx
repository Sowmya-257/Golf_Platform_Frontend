import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { useEffect } from "react";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {

  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;