"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

interface YouTubeVideoProps {
  videoId: string;
  title: string;
  thumbnail?: string;
  className?: string;
}

export function YouTubeVideo({ 
  videoId, 
  title, 
  thumbnail,
  className = "" 
}: YouTubeVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  
  // YouTube thumbnail URL (high quality)
  const defaultThumbnail = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const thumbnailUrl = thumbnail || defaultThumbnail;
  
  // YouTube embed URL
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;

  const handlePlay = () => {
    setIsPlaying(true);
  };

  if (isPlaying) {
    return (
      <div className={`relative w-full ${className}`}>
        <div className="aspect-video">
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full rounded-lg"
          />
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className={`relative w-full cursor-pointer group ${className}`}
      onClick={handlePlay}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="aspect-video relative overflow-hidden rounded-2xl shadow-2xl border border-white/10">
        {/* Thumbnail */}
        <Image
          src={thumbnailUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority
        />
        
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-300" />
        
        {/* YouTube branding */}
        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm rounded-md px-2 py-1">
          <span className="text-white text-xs font-medium">Ver en YouTube</span>
        </div>
        
        {/* Play Button - Centered */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            {/* Outer glow ring */}
            <motion.div
              className="absolute inset-0 w-24 h-24 bg-red-500/30 rounded-full blur-xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Main play button */}
            <div className="relative w-24 h-24 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20 backdrop-blur-sm transition-all duration-300">
              <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
            </div>
          </motion.div>
        </div>
        
        {/* Video title overlay - Bottom */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-bold text-white text-lg mb-2 leading-tight">
              {title}
            </h3>
            <div className="flex items-center space-x-4 text-white/80 text-sm">
              <span>🎯 Reducir tus costes de personal hasta un 70%</span>
            </div>
          </motion.div>
        </div>
        
        {/* Hover effect overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={false}
        />
      </div>
    </motion.div>
  );
}
