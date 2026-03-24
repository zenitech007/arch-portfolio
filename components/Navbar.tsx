'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, User, Mail, Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react'; // 1. Import useState and useEffect

export default function Navbar() {
    const { theme, setTheme } = useTheme();
    const pathname = usePathname();
    const darkMode = theme === 'dark';
    const toggleDarkMode = () => setTheme(darkMode ? 'light' : 'dark');

    // 2. Add a mounted state
    const [mounted, setMounted] = useState(false);

    // 3. Set mounted to true once the component loads in the browser
    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <motion.nav
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10 px-4 py-3 flex items-center justify-between"
        >
            {/* Centered/Left-aligned Navigation Links */}
            <div className="flex items-center gap-8 sm:gap-12 text-gray-300 ml-2 sm:ml-6">
                <Link href="/" className="flex flex-col items-center cursor-pointer group">
                    <User className={`w-6 h-6 transition-colors ${pathname === '/' ? 'text-blue-400' : 'group-hover:text-blue-400'}`} />
                    <span className={`text-[10px] uppercase tracking-wider mt-1 hidden sm:block ${pathname === '/' ? 'text-blue-400' : ''}`}>About</span>
                </Link>
                <Link href="/works" className="flex flex-col items-center cursor-pointer group">
                    <Briefcase className={`w-6 h-6 transition-colors ${pathname.includes('/works') ? 'text-blue-400' : 'group-hover:text-blue-400'}`} />
                    <span className={`text-[10px] uppercase tracking-wider mt-1 hidden sm:block ${pathname.includes('/works') ? 'text-blue-400' : ''}`}>Works</span>
                </Link>
                <Link href="/contact" className="flex flex-col items-center cursor-pointer group">
                    <Mail className={`w-6 h-6 transition-colors ${pathname === '/contact' ? 'text-blue-400' : 'group-hover:text-blue-400'}`} />
                    <span className={`text-[10px] uppercase tracking-wider mt-1 hidden sm:block ${pathname === '/contact' ? 'text-blue-400' : ''}`}>Contact</span>
                </Link>
            </div>

            {/* Right side controls */}
            <div className="flex items-center gap-3">
                <button
                    onClick={toggleDarkMode}
                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition backdrop-blur-sm border border-white/10 flex items-center justify-center w-8 h-8"
                >
                    {/* 4. Only render the Sun/Moon if the component has mounted! */}
                    {mounted ? (
                        darkMode ? <Sun className="w-4 h-4 text-white" /> : <Moon className="w-4 h-4 text-white" />
                    ) : (
                        <div className="w-4 h-4" /> /* Invisible placeholder so the button doesn't shrink */
                    )}
                </button>
                <div className="p-2 bg-white/10 rounded-full sm:hidden cursor-pointer border border-white/10">
                    <Menu className="w-4 h-4 text-white" />
                </div>
            </div>
        </motion.nav>
    );
}