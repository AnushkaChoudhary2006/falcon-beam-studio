import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'Alex Johnson',
  email: () => faker.internet?.email?.() || 'alex@example.com',
  avatar: () => 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  sentence: () => faker.lorem?.sentence?.() || 'A memorable moment captured in time.',
  paragraph: () => faker.lorem?.paragraph?.() || 'This is a special memory worth preserving.',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  int: (opts) => faker.number?.int?.(opts) || Math.floor(Math.random() * (opts?.max || 100)),
  city: () => faker.location?.city?.() || 'San Francisco',
  street: () => faker.location?.streetAddress?.() || '123 Main St',
};

const Header = lazy(() => import('../components/Header'));
const Footer = lazy(() => import('../components/Footer'));
const MemoryTimeline = lazy(() => import('../components/MemoryTimeline'));
const MemoryCard = lazy(() => import('../components/MemoryCard'));
const AchievementCelebration = lazy(() => import('../components/AchievementCelebration'));

const generateMockMemories = (count = 12) => {
  const types = ['photo', 'voice', 'location', 'event'];
  return Array.from({ length: count }, (_, i) => ({
    id: fake.uuid(),
    type: types[i % 4],
    title: fake.sentence(),
    description: fake.paragraph(),
    image: i % 3 === 0 ? `https://images.pexels.com/photos/3417667/pexels-photo-3417667.jpeg}` : null,
    createdAt: fake.recentDate(),
    milestone: i % 5 === 0,
  }));
};

const generateMockStats = () => ({
  photos: fake.int({ min: 10, max: 50 }),
  events: fake.int({ min: 3, max: 15 }),
  locations: fake.int({ min: 5, max: 20 }),
  voiceNotes: fake.int({ min: 2, max: 10 }),
  streak: fake.int({ min: 5, max: 30 }),
});

function Dashboard() {
  const [memories, setMemories] = useState(() => generateMockMemories(8));
  const [stats, setStats] = useState(() => generateMockStats());
  const [showCelebration, setShowCelebration] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [user] = useState({
    name: fake.fullName(),
    email: fake.email(),
    avatar: fake.avatar(),
  });

  const navLinks = [
    { route: '/', label: 'Home' },
    { route: '/photos', label: 'Photo Memories' },
    { route: '/voice-notes', label: 'Voice Notes' },
    { route: '/locations', label: 'Location Memories' },
    { route: '/events', label: 'Milestones' },
    { route: '/documentary', label: 'Documentary Studio' },
    { route: '/profile', label: 'Profile' },
  ];

  const footerLinks = navLinks;

  const handleMemorySelect = (memory) => setSelectedMemory(memory);
  const handleAddMemory = (type) => {
    const newMemory = {
      id: fake.uuid(),
      type,
      title: fake.sentence(),
      description: fake.paragraph(),
      image: type === 'photo' ? `https://images.pexels.com/photos/4160067/pexels-photo-4160067.jpeg}` : null,
      createdAt: new Date().toISOString(),
      milestone: Math.random() > 0.8,
    };
    setMemories(prev => [newMemory, ...prev]);
    if (newMemory.milestone) setShowCelebration(true);
  };

  useEffect(() => {
    if (showCelebration) {
      const timer = setTimeout(() => setShowCelebration(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showCelebration]);

  return (
    <div className="min-h-screen bg-[#2C143B] text-white font-['Inter']">
      <Suspense fallback={<div className="h-20 bg-[#2C143B]/90" />}>
        <Header user={user} navLinks={navLinks} onLogout={() => {}} />
      </Suspense>

      <main className="container mx-auto px-4 md:px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-5xl font-['Playfair_Display'] mb-2">Welcome back, {user.name.split(' ')[0]}</h1>
          <p className="text-gray-300 text-lg">Your life story unfolds here</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Photos', value: stats.photos, icon: 'Camera', color: 'from-pink-500 to-rose-500' },
            { label: 'Events', value: stats.events, icon: 'Calendar', color: 'from-blue-500 to-cyan-500' },
            { label: 'Places', value: stats.locations, icon: 'MapPin', color: 'from-green-500 to-emerald-500' },
            { label: 'Voice Notes', value: stats.voiceNotes, icon: 'Mic', color: 'from-purple-500 to-violet-500' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-gradient-to-br from-[#5C295A] to-[#2C143B] rounded-2xl p-6 shadow-xl border border-white/10"
            >
              <div className="flex items-center justify-between mb-4">
                <Icon name={stat.icon} className="w-8 h-8 text-[#FFB454]" />
                <span className="text-3xl font-bold">{stat.value}</span>
              </div>
              <p className="text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="bg-gradient-to-br from-[#5C295A] to-[#2C143B] rounded-2xl p-6 shadow-xl border border-white/10"
            >
              <h2 className="text-2xl font-['Playfair_Display'] mb-6">Recent Memories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {memories.slice(0, 4).map((memory, i) => (
                  <motion.div
                    key={memory.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                  >
                    <MemoryCard {...memory} onClick={() => handleMemorySelect(memory)} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="bg-gradient-to-br from-[#5C295A] to-[#2C143B] rounded-2xl p-6 shadow-xl border border-white/10 mb-6"
            >
              <h3 className="text-xl font-['Playfair_Display'] mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {[
                  { label: 'Add Photo', icon: 'Camera', action: () => handleAddMemory('photo') },
                  { label: 'Record Voice', icon: 'Mic', action: () => handleAddMemory('voice') },
                  { label: 'Tag Location', icon: 'MapPin', action: () => handleAddMemory('location') },
                  { label: 'Log Event', icon: 'Calendar', action: () => handleAddMemory('event') },
                ].map((action, i) => (
                  <motion.button
                    key={action.label}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={action.action}
                    className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300"
                  >
                    <Icon name={action.icon} className="w-5 h-5 text-[#FFB454]" />
                    <span>{action.label}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="bg-gradient-to-br from-[#5C295A] to-[#2C143B] rounded-2xl p-6 shadow-xl border border-white/10"
            >
              <h3 className="text-xl font-['Playfair_Display'] mb-4">Current Streak</h3>
              <div className="flex items-center gap-4">
                <Icon name="Fire" className="w-12 h-12 text-orange-500" />
                <div>
                  <p className="text-3xl font-bold">{stats.streak}</p>
                  <p className="text-gray-300">days of memories</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <Suspense fallback={<div className="h-96 bg-gradient-to-br from-[#5C295A] to-[#2C143B] rounded-2xl" />}>
          <MemoryTimeline memories={memories} onSelect={handleMemorySelect} />
        </Suspense>
      </main>

      <Suspense fallback={<div className="h-48 bg-[#2C143B]" />}>
        <Footer footerLinks={footerLinks} />
      </Suspense>

      <AnimatePresence>
        {showCelebration && (
          <Suspense fallback={null}>
            <AchievementCelebration type="milestone" stat={{ label: 'New Milestone', value: 'Memory Added' }} />
          </Suspense>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setSelectedMemory(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#2C143B] rounded-2xl p-6 max-w-md w-full shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-['Playfair_Display']">{selectedMemory.title}</h3>
                <button onClick={() => setSelectedMemory(null)} className="text-gray-400 hover:text-white">
                  <Icon name="X" className="w-5 h-5" />
                </button>
              </div>
              <p className="text-gray-300 mb-4">{selectedMemory.description}</p>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Icon name="Calendar" className="w-4 h-4" />
                <span>{format(new Date(selectedMemory.createdAt), 'MMM d, yyyy')}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Dashboard;