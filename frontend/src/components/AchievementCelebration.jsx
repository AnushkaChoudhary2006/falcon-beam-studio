import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Confetti = ({ count = 50 }) => {
  const pieces = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.8,
    duration: 1.2 + Math.random() * 0.6,
    color: ['#FFB454', '#5C295A', '#2C143B', '#FFFFFF'][Math.floor(Math.random() * 4)],
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-2 h-2 rounded-full"
          style={{ backgroundColor: p.color }}
          initial={{ y: -20, x: `${p.x}%`, opacity: 1 }}
          animate={{ y: 400, opacity: 0 }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
};

const AchievementCelebration = ({ type = 'milestone', stat = { label: 'Moments Captured', value: 100 } }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const iconMap = {
    milestone: 'Award',
    photo: 'Camera',
    voice: 'Mic',
    location: 'MapPin',
    event: 'Calendar',
    documentary: 'Film',
  };

  const getTitle = () => {
    const titles = {
      milestone: 'Milestone Reached',
      photo: 'Photo Memory Added',
      voice: 'Voice Note Saved',
      location: 'Location Tagged',
      event: 'Event Captured',
      documentary: 'Documentary Frame Complete',
    };
    return titles[type] || 'Achievement Unlocked';
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="relative bg-[#2C143B] rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl shadow-[#2C143B]/50 border border-[#5C295A]/40"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 15, stiffness: 120 }}
          >
            <Confetti />
            <motion.div
              className="flex flex-col items-center text-center"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FFB454] to-[#5C295A] flex items-center justify-center mb-6 shadow-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, repeatType: 'reverse' }}
              >
                <Icon name={iconMap[type] || 'Award'} className="w-10 h-10 text-white" />
              </motion.div>
              <motion.h2
                className="text-2xl font-['Playfair_Display'] text-white mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {getTitle()}
              </motion.h2>
              <motion.p
                className="text-lg text-gray-300 mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {stat.label}: <span className="font-semibold text-[#FFB454]">{stat.value}</span>
              </motion.p>
              <motion.div
                className="w-24 h-1 bg-gradient-to-r from-[#FFB454] to-[#5C295A] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: 96 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AchievementCelebration;