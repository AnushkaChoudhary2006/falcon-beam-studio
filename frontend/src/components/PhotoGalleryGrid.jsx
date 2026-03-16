import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const PhotoGalleryGrid = ({ photos = [], onPhotoSelect }) => {
  const [selectedId, setSelectedId] = useState(null);

  const handlePhotoClick = (photo) => {
    setSelectedId(photo.id);
    if (onPhotoSelect) onPhotoSelect(photo);
  };

  return (
    <div className="font-['Inter'] bg-[#2C143B] min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl text-white mb-4">
            Photo Memories
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Curated moments captured in cinematic detail
          </p>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {photos.map((photo, index) => (
              <motion.div
                key={photo.id}
                layoutId={photo.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handlePhotoClick(photo)}
                className={`
                  relative aspect-square rounded-2xl overflow-hidden cursor-pointer
                  shadow-[0_20px_40px_rgba(0,0,0,0.4)]
                  hover:shadow-[0_25px_50px_rgba(0,0,0,0.5)]
                  transition-all duration-500
                  ${selectedId === photo.id ? 'ring-4 ring-[#FFB454]' : ''}
                `}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/800x800/5C295A/eaeaea?text=Photo';
                  }}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-['Playfair_Display'] text-white text-lg font-semibold mb-1">
                      {photo.title}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {photo.date}
                    </p>
                  </div>
                </div>

                {selectedId === photo.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 w-8 h-8 bg-[#FFB454] rounded-full flex items-center justify-center"
                  >
                    <Icons.Check className="w-4 h-4 text-[#2C143B]" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {photos.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <Icons.Image className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">
              No photos available
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default PhotoGalleryGrid;