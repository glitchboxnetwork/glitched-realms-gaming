import { FiGlobe, FiLock } from 'react-icons/fi';
import BentoItem from "@/components/ui/holographic-interface";
import { Code, Database } from "lucide-react";

const Services = () => {
  return (
    <section id="services" className="aurora-container aurora-bento-scoped section-padding">
      <div className="aurora-bg"></div>
      <div className="w-full max-w-6xl z-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-white text-center mb-8">What We Do Best</h1>
        <div className="bento-grid">
          
          <BentoItem className="col-span-2 row-span-2 flex flex-col justify-between">
            <svg className="animated-border"><rect width="100%" height="100%" rx="12"/></svg>
            <div>
              <h2 className="text-2xl font-bold text-white">Quantum Analytics</h2>
              <p className="mt-2 text-gray-400">Process complex data streams with our AI-powered visualization engine, providing predictive insights in real-time.</p>
            </div>
            <div className="mt-4 h-48 bg-black/20 border border-white/10 rounded-lg flex items-center justify-center text-gray-500">
              <div className="text-center">
                <Database className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <span className="text-sm">[Live Data Feed Placeholder]</span>
              </div>
            </div>
          </BentoItem>

          <BentoItem className="flex flex-col items-start justify-between">
            <svg className="animated-border"><rect width="100%" height="100%" rx="12"/></svg>
            <div>
              <FiGlobe className="h-8 w-8 text-white" />
              <h2 className="text-xl font-bold text-white mt-4">Orbital CDN</h2>
              <p className="mt-2 text-gray-400 text-sm">Deploy content through a decentralized, global network for unparalleled speed and resilience.</p>
            </div>
          </BentoItem>

          <BentoItem className="flex flex-col items-start justify-between">
            <svg className="animated-border"><rect width="100%" height="100%" rx="12"/></svg>
            <div>
              <FiLock className="h-8 w-8 text-white" />
              <h2 className="text-xl font-bold text-white mt-4">Biometric Auth</h2>
              <p className="mt-2 text-gray-400 text-sm">Secure your system with next-generation biometric authentication protocols.</p>
            </div>
          </BentoItem>
          
          <BentoItem className="col-span-2 col-span-full-mobile">
            <svg className="animated-border"><rect width="100%" height="100%" rx="12"/></svg>
            <div>
              <Code className="h-8 w-8 text-white mb-4" />
              <h2 className="text-xl font-bold text-white">Neural Functions</h2>
              <p className="mt-2 text-gray-400 text-sm">Execute complex backend logic on our adaptive neural network. Scale beyond serverless.</p>
            </div>
          </BentoItem>
        </div>
      </div>
    </section>
  );
};

export default Services;