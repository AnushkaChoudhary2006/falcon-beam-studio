import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import VoiceNoteRecorder from '../components/VoiceNoteRecorder';
import MemoryCard from '../components/MemoryCard';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  sentence: () => faker.lorem?.sentence?.() || 'Voice note caption',
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  int: (opts) => faker.number?.int?.(opts) || 30,
};

const generateMockVoiceNotes = (count = 8) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    type: 'voice',
    title: fake.sentence(),
    caption: fake.sentence(),
    date: fake.pastDate(),
    duration: fake.int({ min: 10, max: 180 }),
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  }));
};

const VoiceNotes = () => {
  const [user] = useState({ name: 'Alex Rivera', avatar: 'https://placehold.co/150x150/e2e8f0/64748b?text=User' });
  const [voiceNotes, setVoiceNotes] = useState(() => generateMockVoiceNotes(8));
  const [playingNote, setPlayingNote] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(null);

  const navLinks = [
    { route: '/', label: 'Home' },
    { route: '/photos', label: 'Photo Memories' },
    { route: '/voice-notes', label: 'Voice Notes' },
    { route: '/locations', label: 'Location Memories' },
    { route: '/events', label: 'Milestones' },
    { route: '/documentary', label: 'Documentary Studio' },
    { route: '/profile', label: 'Profile' },
  ];

  const footerLinks = navLinks;

  const handleRecord = (blob) => {
    const url = URL.createObjectURL(blob);
    const newNote = {
      id: fake.uuid(),
      type: 'voice',
      title: `Voice Note ${voiceNotes.length + 1}`,
      caption: fake.sentence(),
      date: new Date().toISOString(),
      duration: 45,
      audio_url: url,
    };
    setVoiceNotes(prev => [newNote, ...prev]);
  };

  const handlePlay = (note) => {
    if (playingNote?.id === note.id) {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }

    if (playingNote) {
      audioRef.current?.pause();
    }

    setPlayingNote(note);
    setCurrentTime(0);
    setIsPlaying(true);
    audioRef.current = new Audio(note.audio_url);
    audioRef.current.play();

    audioRef.current.ontimeupdate = () => {
      setCurrentTime(audioRef.current.currentTime);
    };

    audioRef.current.onended = () => {
      setIsPlaying(false);
      setPlayingNote(null);
    };
  };

  const handleDelete = (id) => {
    setVoiceNotes(prev => prev.filter(note => note.id !== id));
    if (playingNote?.id === id) {
      audioRef.current?.pause();
      setPlayingNote(null);
      setIsPlaying(false);
    }
  };

  const handleCloseModal = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setPlayingNote(null);
    setIsPlaying(false);
    setCurrentTime(0);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#2C143B] font-['Inter']">
      <Header user={user} navLinks={navLinks} onLogout={() => {}} />
      
      <main className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl text-white mb-4">
            Voice Memories
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Record and relive your stories in your own voice
          </p>
        </motion.div>

        <VoiceNoteRecorder onRecord={handleRecord} onSave={handleRecord} />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-16"
        >
          <h2 className="font-['Playfair_Display'] text-3xl text-white mb-8">Recent Voice Notes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {voiceNotes.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <MemoryCard
                  type="voice"
                  title={note.title}
                  caption={`${Math.floor(note.duration / 60)}:${(note.duration % 60).toString().padStart(2, '0')}`}
                  date={note.date}
                  onClick={() => handlePlay(note)}
                />
              </motion.div>
            ))}
          </div>
          {voiceNotes.length === 0 && (
            <div className="text-center py-16">
              <Icon name="Mic" className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No voice notes yet. Record your first memory above.</p>
            </div>
          )}
        </motion.div>
      </main>

      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer footerLinks={footerLinks} />
      </Suspense>

      <AnimatePresence>
        {playingNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#2C143B] rounded-2xl p-8 max-w-md w-full shadow-2xl shadow-[#2C143B]/50 ring-1 ring-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-['Playfair_Display'] text-2xl text-white mb-1">
                    {playingNote.title}
                  </h3>
                  <p className="text-[#FFB454]/80 text-sm">
                    {Math.floor(playingNote.duration / 60)}:{(playingNote.duration % 60).toString().padStart(2, '0')}
                  </p>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Icon name="X" className="w-6 h-6" />
                </button>
              </div>

              <div className="flex items-center justify-center mb-6">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handlePlay(playingNote)}
                  className="w-20 h-20 bg-[#FFB454] hover:bg-[#FFB454]/90 rounded-full flex items-center justify-center shadow-lg shadow-[#FFB454]/30 transition-all duration-300"
                >
                  <Icon name={isPlaying ? "Pause" : "Play"} className="w-8 h-8 text-[#2C143B]" />
                </motion.button>
              </div>

              <div className="space-y-4">
                <div className="h-2 bg-black/30 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#FFB454] to-[#5C295A]"
                    animate={{ width: `${(currentTime / playingNote.duration) * 100}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-300">
                  <span>{Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, '0')}</span>
                  <span>{Math.floor(playingNote.duration / 60)}:{(playingNote.duration % 60).toString().padStart(2, '0')}</span>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => handleDelete(playingNote.id)}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-2xl transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={handleCloseModal}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 rounded-2xl transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VoiceNotes;