import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const MemoryTimeline = ({ memories = [], onSelect }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  const grouped = memories.reduce((acc, memory) => {
    const month = format(new Date(memory.createdAt), 'MMMM yyyy');
    (acc[month] = acc[month] || []).push(memory);
    return acc;
  }, {});

  const months = Object.keys(grouped).sort((a, b) => new Date(b) - new Date(a));

  return (
    <section ref={ref} className="font-['Inter'] text-[#F9F8F6] bg-[#2C143B] py-16 px-6 sm:px-8">
      <div className="container mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-['Playfair_Display'] text-4xl md:text-5xl text-center mb-12"
        >
          Your Life, Unfolding
        </motion.h2>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#FFB454] to-[#5C295A] -translate-x-1/2" />

          {months.map((month, monthIdx) => (
            <motion.div
              key={month}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: monthIdx * 0.15 }}
              className="mb-12"
            >
              <div className="flex items-center justify-center mb-6">
                <span className="font-['Playfair_Display'] text-xl text-[#FFB454] bg-[#2C143B] px-6 py-2 rounded-2xl shadow-[0_0_20px_rgba(255,180,84,0.25)]">
                  {month}
                </span>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {grouped[month].map((memory, idx) => {
                  const side = idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse';
                  return (
                    <motion.div
                      key={memory.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onSelect && onSelect(memory)}
                      className={`flex flex-col ${side} items-center gap-4 cursor-pointer`}
                    >
                      <div className="relative w-full md:w-48 h-48 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                        <img
                          src={memory.image}
                          alt={memory.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/600x600/2C143B/FFB454?text=Memory';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      </div>

                      <div className="flex-1 text-center md:text-left">
                        <h3 className="font-['Playfair_Display'] text-2xl text-white mb-1">
                          {memory.title}
                        </h3>
                        <p className="text-sm text-gray-300 mb-3">
                          {format(new Date(memory.createdAt), 'MMM d, h:mm a')}
                        </p>
                        <p className="text-gray-200 leading-relaxed">
                          {memory.description}
                        </p>
                        <div className="flex items-center justify-center md:justify-start gap-3 mt-4">
                          <span className="inline-flex items-center gap-1 text-xs text-[#FFB454]">
                            <Icon name={memory.type === 'photo' ? 'Camera' : memory.type === 'voice' ? 'Mic' : memory.type === 'location' ? 'MapPin' : 'Calendar'} size={14} />
                            {memory.type}
                          </span>
                          {memory.milestone && (
                            <span className="inline-flex items-center gap-1 text-xs bg-[#FFB454] text-[#2C143B] px-2 py-1 rounded-full">
                              <Icon name="Star" size={12} />
                              Milestone
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoryTimeline;