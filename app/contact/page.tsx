'use client';

import { Mail, MapPin, Send, Linkedin, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

// Animation variants for smooth staggered loading
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function ContactPage() {
    return (
        <main className="max-w-5xl mx-auto px-4 py-16 flex flex-col md:flex-row gap-12 relative">
            
            {/* Background ambient glow */}
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full -z-10 pointer-events-none" />

            {/* Left Column: Contact Info */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="w-full md:w-5/12 space-y-8"
            >
                <motion.div variants={itemVariants}>
                    <h1 className="text-5xl font-black text-white tracking-tight mb-4">
                        Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Connect</span>
                    </h1>
                    <p className="text-gray-400 font-light leading-relaxed">
                        Whether you have a question, a project idea, or just want to say hi, my inbox is always open.
                    </p>
                </motion.div>

                <div className="space-y-4">
                    {/* Email Card */}
                    <motion.a 
                        href="mailto:hello@zenitech.com"
                        variants={itemVariants}
                        className="flex items-center gap-5 p-4 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl hover:bg-white/5 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-300 group cursor-pointer"
                    >
                        <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 text-blue-400 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all">
                            <Mail className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-light text-gray-400 group-hover:text-blue-300 transition-colors">Email</p>
                            <p className="text-white font-medium">hello@zenitech.com</p>
                        </div>
                    </motion.a>

                    {/* WhatsApp Card */}
                    <motion.a 
                        href="https://wa.me/2340000000000" // Replace with your actual number
                        target="_blank"
                        rel="noopener noreferrer"
                        variants={itemVariants}
                        className="flex items-center gap-5 p-4 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl hover:bg-white/5 hover:border-green-500/50 hover:shadow-[0_0_20px_rgba(34,197,94,0.15)] transition-all duration-300 group cursor-pointer"
                    >
                        <div className="p-3 bg-green-500/10 rounded-xl border border-green-500/20 text-green-400 group-hover:scale-110 group-hover:bg-green-500 group-hover:text-white transition-all">
                            <MessageCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-light text-gray-400 group-hover:text-green-300 transition-colors">WhatsApp</p>
                            <p className="text-white font-medium">Send a message</p>
                        </div>
                    </motion.a>

                    {/* LinkedIn Card */}
                    <motion.a 
                        href="https://linkedin.com/in/yourprofile" // Replace with your actual LinkedIn
                        target="_blank"
                        rel="noopener noreferrer"
                        variants={itemVariants}
                        className="flex items-center gap-5 p-4 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl hover:bg-white/5 hover:border-blue-400/50 hover:shadow-[0_0_20px_rgba(96,165,250,0.15)] transition-all duration-300 group cursor-pointer"
                    >
                        <div className="p-3 bg-blue-400/10 rounded-xl border border-blue-400/20 text-blue-400 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all">
                            <Linkedin className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-light text-gray-400 group-hover:text-blue-300 transition-colors">LinkedIn</p>
                            <p className="text-white font-medium">John Doe</p>
                        </div>
                    </motion.a>

                    {/* Location Card (Static) */}
                    <motion.div 
                        variants={itemVariants}
                        className="flex items-center gap-5 p-4 bg-black/20 backdrop-blur-sm border border-white/5 rounded-2xl"
                    >
                        <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-gray-400">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-light text-gray-400">Location</p>
                            <p className="text-gray-300 font-medium">Lagos, Nigeria</p>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Right Column: Glassmorphism Form */}
            <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-7/12"
            >
                <div className="bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl rounded-[2rem] p-8 md:p-10 relative overflow-hidden">
                    
                    {/* Subtle form glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full -z-10" />

                    <h2 className="text-2xl font-bold text-white mb-8">Send a Message</h2>

                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex-1 space-y-2 group">
                                <label className="text-sm text-gray-400 pl-1 transition-colors group-focus-within:text-blue-400">Name</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all shadow-inner" 
                                    placeholder="John Doe" 
                                />
                            </div>
                            <div className="flex-1 space-y-2 group">
                                <label className="text-sm text-gray-400 pl-1 transition-colors group-focus-within:text-blue-400">Email</label>
                                <input 
                                    type="email" 
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all shadow-inner" 
                                    placeholder="john@example.com" 
                                />
                            </div>
                        </div>
                        <div className="space-y-2 group">
                            <label className="text-sm text-gray-400 pl-1 transition-colors group-focus-within:text-blue-400">Message</label>
                            <textarea 
                                rows={5} 
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all shadow-inner resize-none" 
                                placeholder="Tell me about your project..."
                            />
                        </div>
                        <button className="w-full flex items-center justify-center gap-3 bg-blue-600/90 hover:bg-blue-500 backdrop-blur-md border border-blue-400/50 text-white px-6 py-4 rounded-xl font-bold transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_35px_rgba(59,130,246,0.6)] hover:-translate-y-1">
                            <Send className="w-5 h-5" /> 
                            <span>Send Message</span>
                        </button>
                    </form>
                </div>
            </motion.div>
        </main>
    );
}