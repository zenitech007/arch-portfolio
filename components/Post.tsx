'use client';

import Link from 'next/link';
import { MoreHorizontal, ThumbsUp, MessageSquare, Share2 } from 'lucide-react';
import { PostData } from '@/lib/data';
import { motion } from 'framer-motion';

export default function Post({
    id,
    authorName,
    authorImage,
    date,
    techStack,
    content,
    imageSrc,
    commentsCount
}: PostData) {

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            // Glassmorphism classes applied here!
            className="bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl rounded-xl pb-2 text-white overflow-hidden"
        >
            <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                    <img src={authorImage} alt={authorName} className="w-11 h-11 rounded-full object-cover border border-white/20" />
                    <div>
                        <h3 className="font-bold text-sm tracking-wide">{authorName}</h3>
                        <p className="text-xs text-gray-300 font-light mt-0.5">{date} · <span className="text-blue-300">{techStack}</span></p>
                    </div>
                </div>
                <MoreHorizontal className="text-gray-400 cursor-pointer hover:text-white transition" />
            </div>

            <div className="px-4 pb-3 text-sm font-light leading-relaxed whitespace-pre-wrap text-gray-200">
                <p>{content}</p>
            </div>

            <Link href={`/works/`}>
                <div className="relative group overflow-hidden cursor-pointer">
                    <img src={imageSrc} alt="Post content" className="w-full object-cover max-h-[500px] transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                        <span className="text-white border border-white/30 bg-black/50 backdrop-blur-md px-6 py-2 rounded-full font-medium tracking-wide">
                            View Project Details
                        </span>
                    </div>
                </div>
            </Link>

            <div className="p-4 flex items-center justify-between border-b border-white/10 text-gray-400 text-xs tracking-wider">
                <span>{commentsCount} comments</span>
            </div>

            <div className="flex justify-between px-4 pt-2">
                <button className="flex items-center justify-center gap-2 flex-1 font-medium text-gray-300 hover:bg-white/10 hover:text-white py-2 rounded-lg transition-all duration-200">
                    <ThumbsUp className="w-4 h-4" /> Like
                </button>
                <button className="flex items-center justify-center gap-2 flex-1 font-medium text-gray-300 hover:bg-white/10 hover:text-white py-2 rounded-lg transition-all duration-200">
                    <MessageSquare className="w-4 h-4" /> Comment
                </button>
            </div>
        </motion.div>
    );
}