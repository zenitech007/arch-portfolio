'use client';

import { motion } from 'framer-motion';

export default function IntroSidebar() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl rounded-2xl p-6 text-white"
    >
      <h2 className="text-xl font-bold mb-4 tracking-wide flex items-center gap-2">
        <span className="w-1.5 h-6 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"></span>
        About Me
      </h2>

      <div className="text-gray-300 font-light leading-relaxed space-y-4">
        <p className="font-medium text-white text-lg">
          Building modern AI-powered web apps.
        </p>
        <p>
          Full-stack developer and founder of <span className="text-blue-400 font-medium">ZeniTech</span>, specializing in AI applications, scalable SaaS platforms, and high-performance web systems.
        </p>
        <p>
          Passionate about clean architecture, seamless user experiences, and bridging the gap between complex AI models and intuitive interfaces.
        </p>
      </div>

      <button className="w-full mt-6 bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md text-white font-medium py-2.5 rounded-xl transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
        Download Resume
      </button>
    </motion.div>
  );
}