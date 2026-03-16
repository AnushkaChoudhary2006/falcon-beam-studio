import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import MapMemory from '../components/MapMemory';
import MemoryCard from '../components/MemoryCard';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  latitude: () => faker.location?.latitude?.() || (Math.random() * 180 - 90),
  longitude: () => faker.location?.longitude?.() || (Math.random() * 360 - 180),
  city: () => faker.location?.city?.() || 'Unknown City',
  sentence: () => faker.lorem?.sentence?.() || 'A memorable location.',
  paragraph: () => faker.lorem?.paragraph?.() || 'This place holds special memories.',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  image: () => 'https://images.pexels.com/photos/36419486/pexels-photo-36419486.jpeg',
};

const generateMockLocations = (count = 12) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    latitude: fake.latitude(),
    longitude: fake.longitude(),
    place_name: fake.city(),
    story: fake.paragraph(),
    photo_urls: [fake.image(), fake.image()],
    date: fake.recentDate(),
    x: 20 + Math.random() * 60,
    y: 20 + Math.random() * 60,
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function LocationMemories() {
  const [locations, setLocations] = useState(() => generateMockLocations(12));
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState('map');
  const [sortBy, setSortBy] = useState('date');
  const [newLocation, setNewLocation] = useState({ place_name: '', story: '', latitude: '', longitude: '' });

  const navLinks = [
    { route: '/', label: 'Home' },
    { route: '/photos', label: 'Photo Memories' },
    { route: '/voice-notes', label: 'Voice Notes' },
    { route: '/locations', label: 'Location Memories' },
    { route: '/events', label: 'Milestones' },
    { route: '/documentary', label: 'Documentary Studio' },
    { route: '/profile', label: 'Profile' },
  ];

  const footerLinks = [
    { route: '/', label: 'Home' },
    { route: '/photos', label: 'Photo Memories' },
    { route: '/voice-notes', label: 'Voice Notes' },
    { route: '/locations', label: 'Location Memories' },
    { route: '/events', label: 'Milestones' },
    { route: '/documentary', label: 'Documentary Studio' },
  ];

  const handleAddLocation = () => {
    if (!newLocation.place_name || !newLocation.story) return;
    const location = {
      id: fake.uuid(),
      place_name: newLocation.place_name,
      story: newLocation.story,
      latitude: parseFloat(newLocation.latitude) || fake.latitude(),
      longitude: parseFloat(newLocation.longitude) || fake.longitude(),
      photo_urls: [fake.image()],
      date: new Date().toISOString(),
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
    };
    setLocations(prev => [location, ...prev]);
    setNewLocation({ place_name: '', story: '', latitude: '', longitude: '' });
    setShowAddModal(false);
  };

  const handleDeleteLocation = (id) => {
    setLocations(prev => prev.filter(loc => loc.id !== id));
    setSelectedLocation(null);
  };

  const sortedLocations = [...locations].sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'name') return a.place_name.localeCompare(b.place_name);
    return 0;
  });

  const mockUser = {
    name: 'Cinephile User',
    email: 'user@example.com',
    avatar: 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  };

  return (
    <div className="min-h-screen bg-[#2C143B] font-['Inter']">
      <Header user={mockUser} navLinks={navLinks} onLogout={() => {}} />
      
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl text-white mb-4">
            Location Memories
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Pin your memories to the map and relive every place
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-[#FFB454] text-[#2C143B] rounded-2xl font-semibold shadow-lg shadow-[#FFB454]/30"
          >
            <Icon name="Plus" className="w-5 h-5 inline mr-2" />
            Add Location
          </motion.button>
          
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 rounded-2xl border ${viewMode === 'map' ? 'bg-[#FFB454] text-[#2C143B] border-[#FFB454]' : 'bg-transparent text-white border-white/20'}`}
            >
              <Icon name="Map" className="w-4 h-4 inline mr-2" />
              Map
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-2xl border ${viewMode === 'list' ? 'bg-[#FFB454] text-[#2C143B] border-[#FFB454]' : 'bg-transparent text-white border-white/20'}`}
            >
              <Icon name="List" className="w-4 h-4 inline mr-2" />
              List
            </motion.button>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-[#5C295A] text-white rounded-2xl border border-white/20"
          >
            <option value="date">Sort by Date</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        {viewMode === 'map' && (
          <div className="h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            <MapMemory
              locations={sortedLocations}
              onMarkerSelect={setSelectedLocation}
              onAddMemory={() => setShowAddModal(true)}
            />
          </div>
        )}

        {viewMode === 'list' && (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {sortedLocations.map((loc) => (
              <MemoryCard
                key={loc.id}
                type="location"
                mediaUrl={loc.photo_urls[0]}
                title={loc.place_name}
                caption={loc.story}
                date={loc.date}
                onClick={() => setSelectedLocation(loc)}
              />
            ))}
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {showAddModal && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center p-6 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              className="bg-[#F9F8F6] text-[#333333] rounded-2xl p-6 max-w-md w-full shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold font-['Playfair_Display']">Add Location Memory</h3>
                <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-800">
                  <Icon name="X" className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Place name"
                  value={newLocation.place_name}
                  onChange={(e) => setNewLocation({ ...newLocation, place_name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FFB454]"
                />
                <textarea
                  placeholder="Your story..."
                  value={newLocation.story}
                  onChange={(e) => setNewLocation({ ...newLocation, story: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FFB454] h-24"
                />
                <input
                  type="number"
                  step="any"
                  placeholder="Latitude (optional)"
                  value={newLocation.latitude}
                  onChange={(e) => setNewLocation({ ...newLocation, latitude: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FFB454]"
                />
                <input
                  type="number"
                  step="any"
                  placeholder="Longitude (optional)"
                  value={newLocation.longitude}
                  onChange={(e) => setNewLocation({ ...newLocation, longitude: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FFB454]"
                />
                <div className="flex gap-3">
                  <button
                    onClick={handleAddLocation}
                    className="flex-1 px-4 py-2 bg-[#FFB454] text-[#2C143B] rounded-2xl font-semibold"
                  >
                    Add Memory
                  </button>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-2xl"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {selectedLocation && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center p-6 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLocation(null)}
          >
            <motion.div
              className="bg-[#F9F8F6] text-[#333333] rounded-2xl p-6 max-w-2xl w-full shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold font-['Playfair_Display']">{selectedLocation.place_name}</h3>
                  <p className="text-sm text-gray-600">{new Date(selectedLocation.date).toLocaleDateString()}</p>
                </div>
                <button onClick={() => setSelectedLocation(null)} className="text-gray-500 hover:text-gray-800">
                  <Icon name="X" className="w-5 h-5" />
                </button>
              </div>
              <img
                src={selectedLocation.photo_urls[0]}
                alt={selectedLocation.place_name}
                className="w-full h-64 object-cover rounded-2xl mb-4"
                onError={(e) => (e.target.src = 'https://placehold.co/800x600/F9F8F6/333333?text=Memory')}
              />
              <p className="text-gray-700 mb-4">{selectedLocation.story}</p>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <Icon name="MapPin" className="w-4 h-4" />
                <span>{selectedLocation.latitude.toFixed(4)}, {selectedLocation.longitude.toFixed(4)}</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => handleDeleteLocation(selectedLocation.id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-2xl"
                >
                  Delete
                </button>
                <button
                  onClick={() => setSelectedLocation(null)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-2xl"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer footerLinks={footerLinks} />
      </Suspense>
    </div>
  );
}