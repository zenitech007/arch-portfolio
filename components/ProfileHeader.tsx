'use client';

import { Menu, Camera } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link'; // 1. Import the Link component

export default function ProfileHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-black/40 backdrop-blur-md border-x border-b border-white/10 shadow-2xl rounded-b-3xl overflow-hidden text-white"
    >
      {/* LinkedIn-style Cover Area */}
      <div className="h-32 md:h-48 w-full relative flex items-center justify-center bg-gray-900 border-b border-white/10">
        <img
          src="/images/space-cover.jpg" // Add a nice wide image to your public/images folder
          alt="Cover"
          className="w-full h-full object-cover opacity-70"
        />
        <button className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/20 p-2 rounded-full transition-all duration-300 hover:scale-110">
          <Camera className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="px-4 md:px-8 pb-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between relative -mt-12 md:-mt-16 mb-4">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-6 z-10">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src="/images/my-profile-pic.jpg"
              alt="Olanrewaju Sorunke"
              className="w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-[#0f172a] object-cover shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300"
            />

            <div className="text-center md:text-left mt-2 md:mt-0 md:mb-2">
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">John Doe</h1>
              <p className="text-blue-300 font-medium mt-1 tracking-wide">Web Designer | Full-Stack Dev</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 mt-6 md:mt-0 md:mb-2 z-10">
            {/* 2. Change the button to a Link and add href="/contact" */}
            <Link
              href="/contact"
              className="bg-blue-600/80 hover:bg-blue-500 backdrop-blur-md border border-blue-400/50 text-white px-6 py-2.5 rounded-xl font-semibold w-full md:w-auto text-center transition-all shadow-[0_0_15px_rgba(59,130,246,0.4)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}