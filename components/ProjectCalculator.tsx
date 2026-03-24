'use client';

import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
    Calculator, Check, PenTool, Code, Layout, Clock, Zap, Target
} from 'lucide-react';
import { useRouter } from 'next/navigation';

// -------- TYPES --------
type ServiceType = 'design' | 'development' | 'both';
type Timeline = 'regular' | 'fast' | 'rush';

// -------- ANIMATED COUNTER --------
function AnimatedPrice({ value }: { value: number }) {
    const motionValue = useMotionValue(value);
    const spring = useSpring(motionValue, { damping: 25, stiffness: 120 });

    const formatted = useTransform(spring, (latest) =>
        new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0,
        }).format(latest)
    );

    useEffect(() => {
        motionValue.set(value);
    }, [value]);

    return (
        <motion.span>
            {formatted}
        </motion.span>
    );
}

// -------- MAIN COMPONENT --------
export default function ProjectCalculator() {
    const router = useRouter();
    const [serviceType, setServiceType] = useState<ServiceType>('both');
    const [pages, setPages] = useState<number>(5);
    const [needContent, setNeedContent] = useState(false);
    const [needSEO, setNeedSEO] = useState(false);
    const [timeline, setTimeline] = useState<Timeline>('regular');

    // -------- PRICING --------
    const calculatePrice = () => {
        let base = 0;
        let perPage = 0;

        if (serviceType === 'design') {
            base = 399; perPage = 100;
        } else if (serviceType === 'development') {
            base = 199; perPage = 100;
        } else {
            base = 499; perPage = 200;
        }

        let total = Math.max(base, base + (pages - 1) * perPage);

        if (needContent) total += pages * 50;
        if (needSEO) total += pages * 50;
        if (timeline === 'rush') total += pages * 100;
        if (timeline === 'fast') total += pages * 25;

        return total;
    };

    const agency = 8000 + (pages - 1) * (serviceType === 'both' ? 1000 : 400);
    const freelancer = 3000 + (pages - 1) * (serviceType === 'both' ? 500 : 200);

    // -------- UI --------
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.6)] overflow-hidden text-white w-full max-w-3xl mx-auto aspect-square flex flex-col"
        >
            {/* HEADER */}
            <div className="p-4 sm:p-5 border-b border-white/10 flex items-center gap-3 bg-white/5 shrink-0">
                <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/30 shrink-0">
                    <Calculator className="w-5 h-5 text-blue-400" />
                </div>
                <div className="min-w-0">
                    <h2 className="text-lg font-bold truncate">Project Estimator</h2>
                    <p className="text-xs text-gray-400 truncate">Interactive pricing experience</p>
                </div>
            </div>

            {/* MAIN GRID - Scrollable internally if screen is too small for the square */}
            <div className="grid md:grid-cols-2 flex-1 overflow-y-auto custom-scrollbar">

                {/* LEFT */}
                <div className="p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-6 min-h-min">

                    {/* SERVICE */}
                    <div>
                        <h3 className="section-title"><Layout className="icon" /> Service</h3>
                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                            {[
                                { id: 'design', label: 'Design', icon: PenTool },
                                { id: 'development', label: 'Dev', icon: Code },
                                { id: 'both', label: 'Full', icon: Target },
                            ].map((opt) => (
                                <button
                                    key={opt.id}
                                    onClick={() => setServiceType(opt.id as ServiceType)}
                                    className={`option-card flex flex-col items-center justify-center gap-2 ${serviceType === opt.id && 'active'}`}
                                >
                                    <opt.icon className="w-4 h-4 shrink-0" />
                                    <span className="text-xs font-medium">{opt.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* PAGES WITH CUSTOM SLIDER */}
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="section-title mb-0"><Layout className="icon" /> Pages</h3>
                            <span className="text-2xl font-bold text-blue-400">{pages}</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="30"
                            value={pages}
                            onChange={(e) => setPages(parseInt(e.target.value))}
                            className="dark-slider"
                        />
                    </div>

                    {/* ADDONS */}
                    <div>
                        <h3 className="section-title"><Zap className="icon" /> Add-ons</h3>
                        <div className="space-y-2">
                            {[
                                { label: 'Copywriting', state: needContent, set: setNeedContent },
                                { label: 'SEO Optimization', state: needSEO, set: setNeedSEO },
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    onClick={() => item.set(!item.state)}
                                    className={`addon-card flex-wrap gap-2 ${item.state ? 'active' : ''}`}
                                >
                                    <span className="text-sm">{item.label}</span>
                                    <span className="text-sm text-blue-400 whitespace-nowrap">+$50/page</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* TIMELINE */}
                    <div>
                        <h3 className="section-title"><Clock className="icon" /> Timeline</h3>
                        <div className="space-y-2">
                            {[
                                { id: 'regular', label: 'Standard', price: 'Free' },
                                { id: 'fast', label: 'Fast', price: '+$25/page' },
                                { id: 'rush', label: 'Rush', price: '+$100/page' },
                            ].map((opt) => (
                                <div
                                    key={opt.id}
                                    onClick={() => setTimeline(opt.id as Timeline)}
                                    className={`timeline-card flex-wrap gap-2 ${timeline === opt.id && 'active'}`}
                                >
                                    <span className="text-sm">{opt.label}</span>
                                    <span className="text-xs text-gray-400 whitespace-nowrap">{opt.price}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT */}
                <div className="p-5 sm:p-6 lg:p-8 bg-gradient-to-br from-blue-900/20 to-purple-900/20 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 min-h-min">

                    <div className="flex flex-col gap-4">

                        {/* COMPARISON - Now perfectly stacked */}
                        <div className="flex flex-col gap-2">
                            {/* Agency Card */}
                            <div className="price-card muted flex flex-col items-center">
                                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Agency</p>
                                <span className="text-base sm:text-lg font-semibold text-gray-300">
                                    <AnimatedPrice value={agency} />
                                </span>
                            </div>

                            {/* Freelancer Card */}
                            <div className="price-card muted flex flex-col items-center">
                                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Freelancer</p>
                                <span className="text-base sm:text-lg font-semibold text-gray-300">
                                    <AnimatedPrice value={freelancer} />
                                </span>
                            </div>
                        </div>

                        {/* MAIN PRICE */}
                        <motion.div
                            layout
                            className="price-card main mt-2 flex flex-col justify-center min-h-[160px]"
                        >
                            <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-2">
                                Your Price
                            </p>

                            <div className="flex flex-col gap-1 mb-3">
                                {/* Reduced from text-6xl to text-5xl for better scale */}
                                <span className="text-3xl sm:text-4xl font-black tracking-tighter break-words leading-none">
                                    <AnimatedPrice value={calculatePrice()} />
                                </span>
                            </div>

                            <p className="text-xs text-blue-200/70">
                                Premium quality. Zero headaches.
                            </p>
                        </motion.div>
                    </div>

                    <button
                        onClick={() => router.push('/contact')}
                        className="cta-btn w-full hover:scale-[1.02] transition-transform active:scale-95 mt-6"
                    >
                        Start Your Project
                    </button>
                </div>
            </div>

            {/* STYLES */}
            <style jsx>{`
                .section-title {
                    font-size: 11px;
                    font-weight: 700;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                    color: #9ca3af;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    margin-bottom: 12px;
                }

                .icon {
                    width: 14px;
                    height: 14px;
                    color: #60a5fa;
                }

                .option-card {
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.08);
                    padding: 12px;
                    border-radius: 12px;
                    text-align: center;
                    transition: all 0.2s ease-in-out;
                    cursor: pointer;
                }
                .option-card:hover {
                    background: rgba(255,255,255,0.06);
                }
                .option-card.active {
                    background: rgba(59,130,246,0.15);
                    border-color: rgba(96,165,250,0.5);
                    color: #60a5fa;
                }

                .addon-card, .timeline-card {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 12px 16px;
                    border-radius: 12px;
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.08);
                    cursor: pointer;
                    transition: all 0.2s ease-in-out;
                }
                .addon-card:hover, .timeline-card:hover {
                    background: rgba(255,255,255,0.06);
                }
                .addon-card.active, .timeline-card.active {
                    border-color: rgba(96,165,250,0.5);
                    background: rgba(59,130,246,0.15);
                }

                .price-card {
                    border-radius: 16px;
                    border: 1px solid rgba(255,255,255,0.1);
                }
                .price-card.muted {
                    background: rgba(255,255,255,0.03);
                    padding: 12px 16px;
                }
                .price-card.main {
                    background: linear-gradient(135deg, #1e3a8a, #4c1d95);
                    box-shadow: 0 10px 40px -10px rgba(59,130,246,0.3);
                    border: 1px solid rgba(96,165,250,0.3);
                    padding: 24px;
                }

                .cta-btn {
                    padding: 16px;
                    border-radius: 12px;
                    font-weight: 700;
                    background: white;
                    color: black;
                    box-shadow: 0 4px 14px 0 rgba(255,255,255,0.2);
                }

                /* --- CUSTOM DARK RANGE SLIDER --- */
                .dark-slider {
                    -webkit-appearance: none;
                    width: 100%;
                    background: transparent;
                    height: 24px;
                }
                .dark-slider:focus {
                    outline: none;
                }
                
                /* WebKit (Chrome, Safari, Edge) */
                .dark-slider::-webkit-slider-runnable-track {
                    width: 100%;
                    height: 6px;
                    cursor: pointer;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 8px;
                    border: 1px solid rgba(255,255,255,0.05);
                }
                .dark-slider::-webkit-slider-thumb {
                    border: 2px solid #fff;
                    height: 18px;
                    width: 18px;
                    border-radius: 50%;
                    background: #3b82f6;
                    cursor: pointer;
                    -webkit-appearance: none;
                    margin-top: -7px;
                    box-shadow: 0 0 12px rgba(59, 130, 246, 0.6);
                    transition: transform 0.1s;
                }
                .dark-slider::-webkit-slider-thumb:hover {
                    transform: scale(1.15);
                }

                /* Firefox */
                .dark-slider::-moz-range-track {
                    width: 100%;
                    height: 6px;
                    cursor: pointer;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 8px;
                    border: 1px solid rgba(255,255,255,0.05);
                }
                .dark-slider::-moz-range-thumb {
                    border: 2px solid #fff;
                    height: 18px;
                    width: 18px;
                    border-radius: 50%;
                    background: #3b82f6;
                    cursor: pointer;
                    box-shadow: 0 0 12px rgba(59, 130, 246, 0.6);
                    transition: transform 0.1s;
                }
                .dark-slider::-moz-range-thumb:hover {
                    transform: scale(1.15);
                }

                /* --- CUSTOM SCROLLBAR FOR SQUARE LAYOUT --- */
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.2);
                }
            `}</style>
        </motion.div>
    );
}