import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const typeIcons = {
  photo: 'Image',
  voice: 'Mic',
  location: 'MapPin',
  event: 'Calendar',
};

export default function MemoryCard({ type, mediaUrl, title, caption, tags, date, onClick }) {
  const iconName = typeIcons[type] || 'HelpCircle';

  const formattedDate = date ? new Date(date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '';

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl bg-[#2C143B] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.4)] cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />

      {mediaUrl && type === 'photo' && (
        <img
          src={mediaUrl}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/800x600/2C143B/FFB454?text=Memory';
          }}
        />
      )}

      {type === 'voice' && (
        <div className="flex items-center justify-center w-full h-64 bg-gradient-to-br from-[#5C295A] to-[#2C143B]">
          <Icon name="Mic" className="w-16 h-16 text-[#FFB454] opacity-80" />
        </div>
      )}

      {type === 'location' && (
        <div className="flex items-center justify-center w-full h-64 bg-gradient-to-br from-[#5C295A] to-[#2C143B]">
          <Icon name="MapPin" className="w-16 h-16 text-[#FFB454] opacity-80" />
        </div>
      )}

      {type === 'event' && (
        <div className="flex items-center justify-center w-full h-64 bg-gradient-to-br from-[#5C295A] to-[#2C143B]">
          <Icon name="Calendar" className="w-16 h-16 text-[#FFB454] opacity-80" />
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
        <div className="flex items-center gap-2 mb-2">
          <Icon name={iconName} className="w-4 h-4 text-[#FFB454]" />
          <span className="text-xs font-medium text-[#FFB454] uppercase tracking-wider">{type}</span>
        </div>

        <h3 className="text-xl font-['Playfair_Display'] font-semibold text-white mb-1">{title}</h3>
        {caption && <p className="text-sm text-gray-300 mb-3">{caption}</p>}

        <div className="flex items-center justify-between">
          {tags && tags.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {tags.slice(0, 3).map((tag, idx) => (
                <span key={idx} className="text-xs text-gray-300 bg-white/10 px-2 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}
          {formattedDate && (
            <span className="text-xs text-gray-400">{formattedDate}</span>
          )}
        </div>
      </div>

      <div className="absolute inset-0 bg-[#FFB454] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
    </motion.div>
  );
}