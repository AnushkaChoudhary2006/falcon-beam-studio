import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ProfileCard({ user, onEdit }) {
  const stats = [
    { label: 'Photos', value: user.photoCount || 0, icon: 'Camera' },
    { label: 'Voice Notes', value: user.voiceCount || 0, icon: 'Mic' },
    { label: 'Locations', value: user.locationCount || 0, icon: 'MapPin' },
    { label: 'Events', value: user.eventCount || 0, icon: 'Calendar' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="bg-[#F9F8F6] rounded-2xl shadow-2xl p-8 md:p-12 max-w-4xl mx-auto"
      style={{ boxShadow: '0 25px 50px -12px rgba(44, 20, 59, 0.25)' }}
    >
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6, type: 'spring', stiffness: 100 }}
          className="relative"
        >
          <img
            src={user.avatar || 'https://placehold.co/150x150/e2e8f0/64748b?text=User'}
            alt={user.name}
            className="w-32 h-32 rounded-2xl object-cover border-4 border-[#2C143B] shadow-lg"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
            }}
          />
          <motion.div
            className="absolute -bottom-2 -right-2 bg-[#FFB454] rounded-full p-3 shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon name="Crown" className="w-5 h-5 text-[#2C143B]" />
          </motion.div>
        </motion.div>

        <div className="flex-1 text-center md:text-left">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl md:text-4xl font-['Playfair_Display'] text-[#333333] mb-2"
          >
            {user.name}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg text-gray-600 mb-6"
          >
            {user.bio || 'Documenting life, one memory at a time'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                className="text-center p-4 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex justify-center mb-2">
                  <Icon name={stat.icon} className="w-6 h-6 text-[#5C295A]" />
                </div>
                <div className="text-2xl font-bold text-[#2C143B] font-['Playfair_Display']">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.button
            onClick={onEdit}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            whileHover={{ scale: 1.02, boxShadow: '0 20px 40px -10px rgba(255, 180, 84, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#FFB454] text-[#2C143B] px-8 py-3 rounded-2xl font-semibold text-lg shadow-lg transition-all duration-300 hover:bg-[#FFA033]"
          >
            <span className="flex items-center gap-2">
              <Icon name="Edit3" className="w-5 h-5" />
              Edit Profile
            </span>
          </motion.button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 pt-8 border-t border-gray-200"
      >
        <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Icon name="Mail" className="w-4 h-4 text-[#5C295A]" />
            <span>{user.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Calendar" className="w-4 h-4 text-[#5C295A]" />
            <span>Joined {new Date(user.joinDate).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="MapPin" className="w-4 h-4 text-[#5C295A]" />
            <span>{user.location || 'Earth'}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}