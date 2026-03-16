import React, { useState, useEffect, lazy, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'Alex Rivera',
  email: () => faker.internet?.email?.() || 'alex@example.com',
  sentence: () => faker.lorem?.sentence?.() || 'Capturing life in cinematic frames.',
  avatar: () => 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  int: (opts) => faker.number?.int?.(opts) || Math.floor(Math.random() * 100)
};

const Header = lazy(() => import('../components/Header'));
const Footer = lazy(() => import('../components/Footer'));
const ProfileCard = lazy(() => import('../components/ProfileCard'));
const AchievementCelebration = lazy(() => import('../components/AchievementCelebration'));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const generateUser = () => ({
  id: fake.uuid(),
  name: fake.fullName(),
  email: fake.email(),
  avatar: fake.avatar(),
  bio: fake.sentence(),
  theme: 'cinematic',
  notifications: true,
  joinDate: fake.recentDate(),
  location: 'San Francisco, CA',
  photoCount: fake.int({ min: 10, max: 50 }),
  voiceCount: fake.int({ min: 5, max: 20 }),
  locationCount: fake.int({ min: 3, max: 15 }),
  eventCount: fake.int({ min: 2, max: 10 })
});

function ProfileSettings() {
  const [user, setUser] = useState(() => generateUser());
  const [form, setForm] = useState({ name: user.name, bio: user.bio, theme: user.theme, notifications: user.notifications });
  const [showCelebration, setShowCelebration] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const navLinks = [
    { route: '/', label: 'Home' },
    { route: '/photos', label: 'Photo Memories' },
    { route: '/voice-notes', label: 'Voice Notes' },
    { route: '/locations', label: 'Location Memories' },
    { route: '/events', label: 'Milestones' },
    { route: '/documentary', label: 'Documentary Studio' },
    { route: '/profile', label: 'Profile' }
  ];

  const handleSave = () => {
    setUser(prev => ({ ...prev, ...form }));
    setIsEditing(false);
    setShowCelebration(true);
  };

  const handleLogout = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] font-['Inter']">
      <Suspense fallback={<div className="h-20"/>}>
        <Header user={user} navLinks={navLinks} onLogout={handleLogout} />
      </Suspense>

      <main className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto space-y-12"
        >
          <Suspense fallback={<div className="h-96 bg-gray-200 rounded-2xl animate-pulse"/>}>
            <ProfileCard user={user} onEdit={() => setIsEditing(true)} />
          </Suspense>

          <AnimatePresence mode="wait">
            {isEditing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-2xl shadow-xl p-8"
              >
                <h3 className="text-2xl font-['Playfair_Display'] text-[#2C143B] mb-6">Edit Profile</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FFB454] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                    <textarea
                      value={form.bio}
                      onChange={(e) => setForm({ ...form, bio: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FFB454] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                    <select
                      value={form.theme}
                      onChange={(e) => setForm({ ...form, theme: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FFB454] focus:border-transparent"
                    >
                      <option value="cinematic">Cinematic</option>
                      <option value="dark">Dark</option>
                      <option value="light">Light</option>
                    </select>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="notifications"
                      checked={form.notifications}
                      onChange={(e) => setForm({ ...form, notifications: e.target.checked })}
                      className="w-5 h-5 text-[#FFB454] rounded border-gray-300 focus:ring-[#FFB454]"
                    />
                    <label htmlFor="notifications" className="ml-3 text-gray-700">Enable notifications</label>
                  </div>
                </div>
                <div className="flex gap-4 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="bg-[#FFB454] text-[#2C143B] px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    Save Changes
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsEditing(false)}
                    className="bg-gray-200 text-gray-800 px-6 py-3 rounded-2xl font-semibold hover:bg-gray-300 transition-all"
                  >
                    Cancel
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h3 className="text-2xl font-['Playfair_Display'] text-[#2C143B] mb-6">Account Controls</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 p-4 border border-gray-300 rounded-2xl hover:bg-gray-50 transition-all"
              >
                <Icon name="Key" className="w-5 h-5 text-[#5C295A]" />
                <span className="text-gray-700">Reset Password</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 p-4 border border-gray-300 rounded-2xl hover:bg-gray-50 transition-all"
              >
                <Icon name="Download" className="w-5 h-5 text-[#5C295A]" />
                <span className="text-gray-700">Export Data</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLogout}
                className="flex items-center gap-3 p-4 border border-red-300 text-red-700 rounded-2xl hover:bg-red-50 transition-all"
              >
                <Icon name="LogOut" className="w-5 h-5" />
                <span>Sign Out</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 p-4 border border-red-300 text-red-700 rounded-2xl hover:bg-red-50 transition-all"
              >
                <Icon name="Trash2" className="w-5 h-5" />
                <span>Delete Account</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </main>

      <Suspense fallback={<div className="h-32"/>}>
        <Footer footerLinks={navLinks} />
      </Suspense>

      <Suspense fallback={null}>
        <AnimatePresence>
          {showCelebration && (
            <AchievementCelebration type="milestone" stat={{ label: 'Profile Updated', value: '✓' }} />
          )}
        </AnimatePresence>
      </Suspense>
    </div>
  );
}

export default ProfileSettings;