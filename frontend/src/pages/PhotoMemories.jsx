import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MemoryCard from '../components/MemoryCard';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  caption: () => faker.lorem?.sentence?.() || 'A captured moment in time',
  tags: () => [faker.word?.noun?.() || 'memory', faker.word?.noun?.() || 'life'],
  date: () => faker.date?.recent?.({ days: 365 })?.toISOString?.() || new Date().toISOString(),
  imageUrl: () => `img${faker.word?.noun?.() || 'photo'}-${faker.word?.noun?.() || 'memory'}`,
};

const generateMockPhotos = (count = 12) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    user_id: 123,
    image_url: fake.imageUrl(),
    caption: fake.caption(),
    tags: fake.tags(),
    date: fake.date(),
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function PhotoMemories() {
  const [photos, setPhotos] = useState(() => generateMockPhotos(12));
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [filterTag, setFilterTag] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [uploadModal, setUploadModal] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [newPhoto, setNewPhoto] = useState({ caption: '', tags: '', date: new Date().toISOString() });

  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://placehold.co/150x150/e2e8f0/64748b?text=User'
  };

  const navLinks = [
    { route: '/', label: 'Home' },
    { route: '/photos', label: 'Photo Memories' },
    { route: '/voice-notes', label: 'Voice Notes' },
    { route: '/locations', label: 'Location Memories' },
    { route: '/events', label: 'Milestones' },
    { route: '/documentary', label: 'Documentary Studio' },
    { route: '/profile', label: 'Profile' }
  ];

  const footerLinks = [
    { route: '/', label: 'Home' },
    { route: '/photos', label: 'Photo Memories' },
    { route: '/voice-notes', label: 'Voice Notes' },
    { route: '/locations', label: 'Location Memories' },
    { route: '/events', label: 'Milestones' },
    { route: '/documentary', label: 'Documentary Studio' }
  ];

  const filteredPhotos = photos
    .filter(photo => !filterTag || photo.tags.some(tag => tag.toLowerCase().includes(filterTag.toLowerCase())))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'caption') return a.caption.localeCompare(b.caption);
      return 0;
    });

  const handleUpload = () => {
    if (!newPhoto.caption) return;
    
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          const photo = {
            id: fake.uuid(),
            user_id: 123,
            image_url: 'https://images.pexels.com/photos/4550433/pexels-photo-4550433.jpeg',
            caption: newPhoto.caption,
            tags: newPhoto.tags.split(',').map(tag => tag.trim()).filter(Boolean),
            date: newPhoto.date,
          };
          setPhotos(prev => [photo, ...prev]);
          setUploadModal(false);
          setNewPhoto({ caption: '', tags: '', date: new Date().toISOString() });
          setUploadProgress(0);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDelete = (id) => {
    setPhotos(prev => prev.filter(photo => photo.id !== id));
    setSelectedPhoto(null);
  };

  return (
    <div className="min-h-screen bg-[#2C143B] font-['Inter']">
      <Header user={user} navLinks={navLinks} onLogout={() => {}} />
      
      <main className="container mx-auto px-4 py-12">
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap gap-4 mb-8 justify-center"
        >
          <button
            onClick={() => setUploadModal(true)}
            className="px-6 py-3 bg-[#FFB454] text-[#2C143B] rounded-2xl font-semibold hover:bg-[#FFC97A] transition-all duration-300 hover:scale-105"
          >
            <Icon name="Upload" className="w-4 h-4 inline mr-2" />
            Upload Photo
          </button>
          
          <input
            type="text"
            placeholder="Filter by tag..."
            value={filterTag}
            onChange={(e) => setFilterTag(e.target.value)}
            className="px-4 py-3 bg-[#5C295A]/30 text-white rounded-2xl border border-white/10 focus:border-[#FFB454] focus:outline-none"
          />
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 bg-[#5C295A]/30 text-white rounded-2xl border border-white/10 focus:border-[#FFB454] focus:outline-none"
          >
            <option value="date">Sort by Date</option>
            <option value="caption">Sort by Caption</option>
          </select>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredPhotos.map((photo, index) => (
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
                onClick={() => setSelectedPhoto(photo)}
                className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.5)] transition-all duration-500"
              >
                <img
                  src={photo.image_url}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.src = 'https://placehold.co/800x800/5C295A/eaeaea?text=Photo')}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-['Playfair_Display'] text-white text-lg font-semibold mb-1">
                      {photo.caption}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {new Date(photo.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPhotos.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <Icon name="Image" className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No photos match your filter</p>
          </motion.div>
        )}
      </main>

      <Footer footerLinks={footerLinks} />

      <AnimatePresence>
        {uploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#2C143B] rounded-2xl p-8 max-w-md w-full border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-['Playfair_Display'] text-2xl text-white mb-6">Upload New Memory</h2>
              
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Caption"
                  value={newPhoto.caption}
                  onChange={(e) => setNewPhoto({ ...newPhoto, caption: e.target.value })}
                  className="w-full px-4 py-3 bg-[#5C295A]/30 text-white rounded-2xl border border-white/10 focus:border-[#FFB454] focus:outline-none"
                />
                
                <input
                  type="text"
                  placeholder="Tags (comma separated)"
                  value={newPhoto.tags}
                  onChange={(e) => setNewPhoto({ ...newPhoto, tags: e.target.value })}
                  className="w-full px-4 py-3 bg-[#5C295A]/30 text-white rounded-2xl border border-white/10 focus:border-[#FFB454] focus:outline-none"
                />
                
                <input
                  type="date"
                  value={newPhoto.date.split('T')[0]}
                  onChange={(e) => setNewPhoto({ ...newPhoto, date: new Date(e.target.value).toISOString() })}
                  className="w-full px-4 py-3 bg-[#5C295A]/30 text-white rounded-2xl border border-white/10 focus:border-[#FFB454] focus:outline-none"
                />
              </div>

              {uploadProgress > 0 && (
                <div className="mt-4">
                  <div className="bg-white/10 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${uploadProgress}%` }}
                      className="bg-[#FFB454] h-full"
                    />
                  </div>
                  <p className="text-gray-300 text-sm mt-2">Uploading... {uploadProgress}%</p>
                </div>
              )}

              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleUpload}
                  disabled={uploadProgress > 0}
                  className="flex-1 px-4 py-3 bg-[#FFB454] text-[#2C143B] rounded-2xl font-semibold hover:bg-[#FFC97A] transition-all duration-300 disabled:opacity-50"
                >
                  Upload
                </button>
                <button
                  onClick={() => setUploadModal(false)}
                  disabled={uploadProgress > 0}
                  className="flex-1 px-4 py-3 bg-[#5C295A]/50 text-white rounded-2xl border border-white/10 hover:bg-[#5C295A]/70 transition-all duration-300 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#2C143B] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedPhoto.image_url}
                  alt={selectedPhoto.caption}
                  className="w-full h-96 object-cover"
                  onError={(e) => (e.target.src = 'https://placehold.co/1200x800/5C295A/eaeaea?text=Photo')}
                />
                
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-all duration-300"
                >
                  <Icon name="X" className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8">
                <h2 className="font-['Playfair_Display'] text-3xl text-white mb-4">
                  {selectedPhoto.caption}
                </h2>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedPhoto.tags.map((tag, idx) => (
                    <span key={idx} className="text-sm text-gray-300 bg-white/10 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-gray-300 mb-6">
                  Captured on {new Date(selectedPhoto.date).toLocaleDateString(undefined, { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>

                <div className="flex gap-4">
                  <button
                    onClick={() => handleDelete(selectedPhoto.id)}
                    className="px-6 py-3 bg-red-600/80 text-white rounded-2xl font-semibold hover:bg-red-600 transition-all duration-300 hover:scale-105"
                  >
                    <Icon name="Trash2" className="w-4 h-4 inline mr-2" />
                    Delete
                  </button>
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="px-6 py-3 bg-[#5C295A]/50 text-white rounded-2xl border border-white/10 hover:bg-[#5C295A]/70 transition-all duration-300"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}