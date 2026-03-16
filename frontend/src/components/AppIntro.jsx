import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AppIntro({ onGetStarted }) {
  return (
    <section className="min-h-screen bg-[#2C143B] text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <h1 className="font-['Playfair_Display'] text-5xl md:text-8xl leading-tight mb-6">
            Your Life, Cinematic
          </h1>
          <p className="font-['Inter'] text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto mb-10">
            Effortlessly weave photos, audio, and moments into a personal documentary that tells your story.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1.2, ease: 'easeOut' }}
          className="relative w-full max-w-5xl h-80 md:h-96 mb-12 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
        >
          <img
            src="https://images.pexels.com/photos/8652199/pexels-photo-8652199.jpeg"
            alt="Life moments collage"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/1200x400/2C143B/FFB454?text=Life+Documentary';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C143B] via-transparent to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <button
            onClick={onGetStarted}
            className="group relative px-8 py-4 bg-[#FFB454] text-[#2C143B] font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span className="relative z-10">Start Your Documentary</span>
            <motion.div
              className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-2xl"
              initial={{ scale: 0.8 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
          </button>

          <div className="flex items-center gap-4 text-gray-300">
            <div className="flex -space-x-2">
              <img
                src="https://placehold.co/40x40/e2e8f0/64748b?text=A"
                alt="User A"
                className="w-10 h-10 rounded-full border-2 border-[#2C143B]"
              />
              <img
                src="https://placehold.co/40x40/e2e8f0/64748b?text=B"
                alt="User B"
                className="w-10 h-10 rounded-full border-2 border-[#2C143B]"
              />
              <img
                src="https://placehold.co/40x40/e2e8f0/64748b?text=C"
                alt="User C"
                className="w-10 h-10 rounded-full border-2 border-[#2C143B]"
              />
            </div>
            <span className="font-['Inter'] text-sm">Join 10k+ storytellers</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1.5 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl"
        >
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#5C295A] rounded-2xl mb-4">
              <Icon name="Camera" className="w-8 h-8 text-[#FFB454]" />
            </div>
            <h3 className="font-['Playfair_Display'] text-xl mb-2">Capture</h3>
            <p className="font-['Inter'] text-sm text-gray-300">Photos, audio, and locations in one tap</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#5C295A] rounded-2xl mb-4">
              <Icon name="Film" className="w-8 h-8 text-[#FFB454]" />
            </div>
            <h3 className="font-['Playfair_Display'] text-xl mb-2">Weave</h3>
            <p className="font-['Inter'] text-sm text-gray-300">AI arranges moments into narrative arcs</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#5C295A] rounded-2xl mb-4">
              <Icon name="Play" className="w-8 h-8 text-[#FFB454]" />
            </div>
            <h3 className="font-['Playfair_Display'] text-xl mb-2">Premiere</h3>
            <p className="font-['Inter'] text-sm text-gray-300">Watch your life unfold on screen</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}