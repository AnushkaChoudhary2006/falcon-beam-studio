import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const MapMemory = ({ locations = [], onMarkerSelect, onAddMemory }) => {
  const mapRef = useRef(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [mapCenter, setMapCenter] = useState({ x: 50, y: 50 });

  const safeLocations = Array.isArray(locations) ? locations : [];

  const handleMarkerClick = (location) => {
    setSelectedLocation(location);
    if (onMarkerSelect) onMarkerSelect(location);
  };

  const handleAddClick = () => {
    if (onAddMemory) onAddMemory();
  };

  useEffect(() => {
    if (safeLocations.length > 0) {
      const first = safeLocations[0];
      setMapCenter({ x: first.x || 50, y: first.y || 50 });
    }
  }, [safeLocations]);

  return (
    <div className="relative w-full h-full bg-[#2C143B] rounded-2xl overflow-hidden shadow-2xl" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#2C143B] via-[#5C295A] to-[#2C143B] opacity-90" />
      <div ref={mapRef} className="relative w-full h-full">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/592753/pexels-photo-592753.jpeg')] bg-cover bg-center opacity-20" />

        <AnimatePresence>
          {safeLocations.map((loc, idx) => (
            <motion.div
              key={loc.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.15, type: "spring", stiffness: 300, damping: 20 }}
              onMouseEnter={() => setHoveredId(loc.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <motion.button
                onClick={() => handleMarkerClick(loc)}
                className="relative group"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className="w-4 h-4 bg-[#FFB454] rounded-full shadow-lg shadow-[#FFB454]/50" />
                <motion.div
                  className="absolute inset-0 bg-[#FFB454] rounded-full"
                  animate={{ scale: hoveredId === loc.id ? [1, 1.8, 1.8] : 1 }}
                  transition={{ repeat: hoveredId === loc.id ? Infinity : 0, duration: 1.5 }}
                  style={{ opacity: hoveredId === loc.id ? 0.3 : 0 }}
                />
              </motion.button>

              <AnimatePresence>
                {hoveredId === loc.id && (
                  <motion.div
                    className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-[#F9F8F6] text-[#333333] px-3 py-2 rounded-2xl shadow-xl"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-semibold text-sm whitespace-nowrap">{loc.title}</p>
                    <p className="text-xs text-gray-600">{loc.date}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>

        <motion.button
          onClick={handleAddClick}
          className="absolute bottom-6 right-6 bg-[#FFB454] text-[#2C143B] p-4 rounded-full shadow-2xl shadow-[#FFB454]/40"
          whileHover={{ scale: 1.1, backgroundColor: "#FFA733" }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <Icons.Plus className="w-6 h-6" />
        </motion.button>

        <AnimatePresence>
          {selectedLocation && (
            <motion.div
              className="absolute inset-0 bg-black/60 flex items-center justify-center p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLocation(null)}
            >
              <motion.div
                className="bg-[#F9F8F6] text-[#333333] rounded-2xl p-6 max-w-md w-full shadow-2xl"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold" style={{ fontFamily: "Playfair Display, serif" }}>
                      {selectedLocation.title}
                    </h3>
                    <p className="text-sm text-gray-600">{selectedLocation.date}</p>
                  </div>
                  <button
                    onClick={() => setSelectedLocation(null)}
                    className="text-gray-500 hover:text-gray-800 transition-colors"
                  >
                    <Icons.X className="w-5 h-5" />
                  </button>
                </div>
                <img
                  src={selectedLocation.image || "https://images.pexels.com/photos/6398903/pexels-photo-6398903.jpeg"}
                  alt={selectedLocation.title}
                  className="w-full h-40 object-cover rounded-2xl mb-4"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/600x400/F9F8F6/333333?text=Memory';
                  }}
                />
                <p className="text-gray-700 mb-4">{selectedLocation.description}</p>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Icons.MapPin className="w-4 h-4" />
                  <span>{selectedLocation.address}</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MapMemory;