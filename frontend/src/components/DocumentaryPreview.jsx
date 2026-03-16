import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function DocumentaryPreview({ videoUrl = 'https://images.pexels.com/photos/6468723/pexels-photo-6468723.jpeg', year = new Date().getFullYear(), onPlay, onDownload }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const videoRef = useRef(null);

  const handlePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
        if (onPlay) onPlay();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleDownload = () => {
    if (onDownload) onDownload();
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-[#2C143B] text-white font-['Inter'] p-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-5xl"
      >
        <div className="text-center mb-8">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-6xl font-['Playfair_Display'] tracking-tight mb-2"
          >
            Your {year} Documentary
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
          >
            A cinematic journey through your most cherished memories, moments, and milestones.
          </motion.p>
        </div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="relative bg-black rounded-2xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
        >
          <div className="aspect-video relative">
            <img
              src={videoUrl}
              alt="Documentary Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1280x720/2C143B/FFFFFF?text=Documentary+Preview';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                onClick={handlePlay}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-lg"
              >
                <Icon name={isPlaying ? 'Pause' : 'Play'} className="w-8 h-8 ml-1" />
              </motion.button>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="text-sm text-white/80">{isPlaying ? 'Now Playing' : 'Ready to Watch'}</span>
              <span className="text-sm text-white/80">{year} • 4 min</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            onClick={handlePlay}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 rounded-2xl bg-[#FFB454] text-[#2C143B] font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
          >
            <Icon name={isPlaying ? 'Pause' : 'Play'} className="w-5 h-5" />
            {isPlaying ? 'Pause' : 'Play Documentary'}
          </motion.button>

          <motion.button
            onClick={handleDownload}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 rounded-2xl bg-[#5C295A] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
          >
            <Icon name="Download" className="w-5 h-5" />
            Download HD
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 rounded-2xl bg-transparent border-2 border-[#FFB454] text-[#FFB454] font-semibold hover:bg-[#FFB454] hover:text-[#2C143B] transition-all duration-300 flex items-center gap-2"
          >
            <Icon name="Share2" className="w-5 h-5" />
            Share
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {showConfetti && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 pointer-events-none flex items-center justify-center z-50"
            >
              <div className="text-6xl">🎉</div>
            </motion.div>
          )}
        </AnimatePresence>

        <video
          ref={videoRef}
          className="hidden"
          onEnded={handleVideoEnd}
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      </motion.div>
    </div>
  );
}

export default DocumentaryPreview;