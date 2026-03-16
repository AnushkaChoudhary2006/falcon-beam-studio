import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const EventTimeline = ({ events = [], onEventSelect }) => {
  const [visibleCards, setVisibleCards] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set(prev).add(entry.target.dataset.id));
          }
        });
      },
      { threshold: 0.3 }
    );

    const cards = document.querySelectorAll('[data-timeline-card]');
    cards.forEach((card) => observer.observe(card));

    return () => cards.forEach((card) => observer.unobserve(card));
  }, [events]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getIconName = (type) => {
    switch (type) {
      case 'photo': return 'Camera';
      case 'audio': return 'Mic';
      case 'location': return 'MapPin';
      case 'milestone': return 'Star';
      default: return 'Calendar';
    }
  };

  return (
    <div className="min-h-screen bg-[#2C143B] py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-['Playfair_Display'] text-white mb-4">
            Life's Journey
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto font-['Inter']">
            Every moment captured, every memory preserved in cinematic detail
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#FFB454] via-[#5C295A] to-[#2C143B]"></div>

          <AnimatePresence>
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                data-id={event.id}
                data-timeline-card
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={visibleCards.has(event.id) ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-gradient-to-br from-[#5C295A] to-[#2C143B] rounded-2xl p-6 shadow-2xl cursor-pointer border border-[#FFB454]/20 hover:border-[#FFB454]/40 transition-all duration-300"
                    onClick={() => onEventSelect?.(event)}
                  >
                    <div className="flex items-center mb-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-12 h-12 bg-[#FFB454] rounded-full flex items-center justify-center mr-4 shadow-lg"
                      >
                        <Icon name={getIconName(event.type)} className="w-6 h-6 text-[#2C143B]" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-['Playfair_Display'] text-white font-semibold">
                          {event.title}
                        </h3>
                        <p className="text-sm text-[#FFB454] font-['Inter']">
                          {formatDate(event.date)}
                        </p>
                      </div>
                    </div>
                    
                    {event.image && (
                      <motion.div 
                        className="mb-4 rounded-xl overflow-hidden"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      >
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-48 object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/600x400/5C295A/FFB454?text=Event';
                          }}
                        />
                      </motion.div>
                    )}
                    
                    <p className="text-gray-300 font-['Inter'] leading-relaxed mb-4">
                      {event.description}
                    </p>
                    
                    {event.location && (
                      <div className="flex items-center text-sm text-gray-400 font-['Inter']">
                        <Icon name="MapPin" className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                    )}
                  </motion.div>
                </div>

                <div className="absolute left-8 transform -translate-x-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={visibleCards.has(event.id) ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                    className="w-6 h-6 bg-[#FFB454] rounded-full border-4 border-[#2C143B] shadow-lg"
                  ></motion.div>
                </div>

                <div className="w-1/2"></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {events.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Icon name="Calendar" className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400 font-['Inter'] text-lg">
              No events yet. Start documenting your journey!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default EventTimeline;