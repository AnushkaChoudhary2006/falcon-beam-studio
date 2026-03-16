import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import AchievementCelebration from '../components/AchievementCelebration';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  title: () => faker.lorem?.sentence?.(3) || 'Documentary Title',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  year: () => faker.number?.int?.({ min: 2020, max: 2024 }) || 2023,
  image: () => 'https://images.pexels.com/photos/3137890/pexels-photo-3137890.jpeg'
};

const generateMockDocumentaries = (count = 6) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.title(),
    video_url: fake.image(),
    year: fake.year(),
    created_at: fake.recentDate()
  }));
};

const Footer = lazy(() => import('../components/Footer'));

export default function DocumentaryStudio() {
  const [documentaries, setDocumentaries] = useState(() => generateMockDocumentaries());
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const user = { name: 'Alex', avatar: 'https://placehold.co/150x150/e2e8f0/64748b?text=User' };
  const navLinks = [
    { route: '/', label: 'Home' },
    { route: '/photos', label: 'Photo Memories' },
    { route: '/voice-notes', label: 'Voice Notes' },
    { route: '/locations', label: 'Location Memories' },
    { route: '/events', label: 'Milestones' },
    { route: '/documentary', label: 'Documentary Studio' }
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setProgress(0);
    setShowWizard(false);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          const newDoc = {
            id: fake.uuid(),
            title: `My ${selectedYear} Documentary`,
            video_url: fake.image(),
            year: selectedYear,
            created_at: new Date().toISOString()
          };
          setDocumentaries(prev => [newDoc, ...prev]);
          setShowCelebration(true);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 300);
  };

  const handleSelectDoc = (doc) => setSelectedDoc(doc);

  return (
    <div className="min-h-screen bg-[#2C143B]">
      <Header user={user} navLinks={navLinks} onLogout={() => {}} />
      
      <main className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-['Playfair_Display'] text-white mb-4">
            Documentary Studio
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Transform your memories into cinematic masterpieces
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-gradient-to-br from-[#5C295A] to-[#2C143B] rounded-2xl p-8 shadow-2xl"
          >
            <h2 className="text-3xl font-['Playfair_Display'] text-white mb-6">
              Create New Documentary
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-gray-300 mb-2">Select Year</label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                  className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-[#FFB454]"
                >
                  {[2020, 2021, 2022, 2023, 2024].map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
              <motion.button
                onClick={() => setShowWizard(true)}
                disabled={isGenerating}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-[#FFB454] text-[#2C143B] font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Generate Documentary
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="bg-gradient-to-br from-[#5C295A] to-[#2C143B] rounded-2xl p-8 shadow-2xl"
          >
            <h3 className="text-3xl font-['Playfair_Display'] text-white mb-6">
              Quick Stats
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FFB454]">{documentaries.length}</div>
                <div className="text-sm text-gray-300">Documentaries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FFB454]">2024</div>
                <div className="text-sm text-gray-300">Latest Year</div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-['Playfair_Display'] text-white mb-8 text-center">
            My Documentaries
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documentaries.map((doc, index) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => handleSelectDoc(doc)}
                className="bg-gradient-to-br from-[#2C143B] to-[#5C295A] rounded-2xl overflow-hidden shadow-xl cursor-pointer group"
              >
                <div className="aspect-video relative">
                  <img
                    src={doc.video_url}
                    alt={doc.title}
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target.src = 'https://placehold.co/400x300/2C143B/FFB454?text=Doc')}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-['Playfair_Display'] text-white mb-1">{doc.title}</h3>
                    <p className="text-sm text-gray-300">{doc.year}</p>
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur rounded-full flex items-center justify-center group-hover:bg-[#FFB454] transition-colors">
                    <Icon name="Play" className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      <Suspense fallback={<div className="h-64 bg-[#2C143B]" />}>
        <Footer footerLinks={navLinks} />
      </Suspense>

      <AnimatePresence>
        {showWizard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#2C143B] rounded-2xl p-8 max-w-md w-full border border-white/10"
            >
              <h3 className="text-2xl font-['Playfair_Display'] text-white mb-6">
                Generate Documentary
              </h3>
              <p className="text-gray-300 mb-6">
                Create a cinematic journey through your {selectedYear} memories. This will take a few minutes.
              </p>
              <div className="flex gap-4">
                <motion.button
                  onClick={handleGenerate}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 py-3 bg-[#FFB454] text-[#2C143B] font-semibold rounded-2xl"
                >
                  Start Generation
                </motion.button>
                <motion.button
                  onClick={() => setShowWizard(false)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 py-3 bg-white/10 text-white font-semibold rounded-2xl"
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {isGenerating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="bg-[#2C143B] rounded-2xl p-8 max-w-md w-full mx-6 text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 mx-auto mb-6"
              >
                <Icon name="Film" className="w-full h-full text-[#FFB454]" />
              </motion.div>
              <h3 className="text-2xl font-['Playfair_Display'] text-white mb-2">
                Creating Your Documentary
              </h3>
              <p className="text-gray-300 mb-6">
                We're weaving your memories into a cinematic masterpiece...
              </p>
              <div className="w-full bg-black/30 rounded-full h-3 mb-4">
                <motion.div
                  className="bg-gradient-to-r from-[#FFB454] to-[#5C295A] h-3 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-sm text-gray-400">{Math.round(progress)}% Complete</p>
            </motion.div>
          </motion.div>
        )}

        {selectedDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="w-full max-w-4xl"
            >
              <div className="bg-[#2C143B] rounded-2xl overflow-hidden">
                <div className="aspect-video relative">
                  <img
                    src={selectedDoc.video_url}
                    alt={selectedDoc.title}
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target.src = 'https://placehold.co/1280x720/2C143B/FFFFFF?text=Documentary')}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h2 className="text-3xl font-['Playfair_Display'] text-white mb-2">{selectedDoc.title}</h2>
                    <p className="text-gray-300">{selectedDoc.year}</p>
                  </div>
                  <motion.button
                    onClick={() => setSelectedDoc(null)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute top-6 right-6 w-12 h-12 bg-black/50 backdrop-blur rounded-full flex items-center justify-center"
                  >
                    <Icon name="X" className="w-6 h-6 text-white" />
                  </motion.button>
                </div>
                <div className="p-6 flex gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-[#FFB454] text-[#2C143B] font-semibold rounded-2xl flex items-center gap-2"
                  >
                    <Icon name="Play" className="w-5 h-5" />
                    Play
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-[#5C295A] text-white font-semibold rounded-2xl flex items-center gap-2"
                  >
                    <Icon name="Download" className="w-5 h-5" />
                    Download
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-transparent border-2 border-[#FFB454] text-[#FFB454] font-semibold rounded-2xl flex items-center gap-2"
                  >
                    <Icon name="Share2" className="w-5 h-5" />
                    Share
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {showCelebration && (
          <AchievementCelebration
            type="documentary"
            stat={{ label: 'Documentary Created', value: selectedYear }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}