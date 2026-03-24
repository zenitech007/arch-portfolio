'use client';

import { Image as ImageIcon, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CreatePost() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl rounded-2xl p-4 text-white"
    >
      <div className="flex gap-3 border-b border-white/10 pb-4">
        <img src="/images/my-profile-pic.jpg" alt="Profile" className="w-11 h-11 rounded-full border border-white/20 object-cover" />

        <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-full px-5 text-left text-gray-400 transition-all duration-300 flex items-center justify-between group">
          <span>Share your latest work...</span>
          <Sparkles className="w-4 h-4 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>
      </div>

      <div className="flex justify-around pt-3">
        <button className="flex items-center justify-center gap-2 flex-1 font-medium text-gray-300 hover:bg-white/10 hover:text-white py-2 rounded-lg transition-all duration-200">
          <ImageIcon className="text-green-400 w-5 h-5" />
          <span>Photo/video</span>
        </button>
      </div>
    </motion.div>
  );
}