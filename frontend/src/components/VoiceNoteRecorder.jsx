import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function VoiceNoteRecorder({ onRecord, onSave }) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [waveformBars, setWaveformBars] = useState(Array(40).fill(0));
  const [permission, setPermission] = useState('prompt');
  const [audioBlob, setAudioBlob] = useState(null);
  const [title, setTitle] = useState('');
  
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const intervalRef = useRef(null);
  const waveformIntervalRef = useRef(null);

  useEffect(() => {
    if (isRecording && !isPaused) {
      intervalRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
      
      waveformIntervalRef.current = setInterval(() => {
        setWaveformBars(prev => 
          prev.map(() => Math.random() * 60 + 10)
        );
      }, 150);
    } else {
      clearInterval(intervalRef.current);
      clearInterval(waveformIntervalRef.current);
      if (!isRecording) {
        setWaveformBars(Array(40).fill(0));
      }
    }
    
    return () => {
      clearInterval(intervalRef.current);
      clearInterval(waveformIntervalRef.current);
    };
  }, [isRecording, isPaused]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const requestPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      setPermission('granted');
    } catch (error) {
      setPermission('denied');
    }
  };

  const startRecording = async () => {
    if (permission !== 'granted') {
      await requestPermission();
      if (permission !== 'granted') return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        if (onRecord) onRecord(blob);
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      setDuration(0);
      setAudioBlob(null);
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
        setIsPaused(false);
      } else {
        mediaRecorderRef.current.pause();
        setIsPaused(true);
      }
    }
  };

  const handleSave = () => {
    if (audioBlob && title.trim()) {
      onSave({
        title: title.trim(),
        audio: audioBlob,
        duration,
        timestamp: new Date().toISOString()
      });
      setTitle('');
      setAudioBlob(null);
      setDuration(0);
    }
  };

  const handleRetake = () => {
    setAudioBlob(null);
    setDuration(0);
    setTitle('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto font-['Inter']"
    >
      <div className="bg-[#2C143B] rounded-2xl p-8 shadow-2xl shadow-[#2C143B]/50 ring-1 ring-white/10">
        <AnimatePresence mode="wait">
          {!audioBlob ? (
            <motion.div
              key="recorder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-['Playfair_Display'] text-white">
                  Voice Note Recorder
                </h2>
                <p className="text-[#FFB454]/80 text-sm">
                  {isRecording ? 'Recording your story...' : 'Press the mic to begin recording'}
                </p>
              </div>

              <div className="flex justify-center items-center space-x-4">
                <motion.div 
                  className="text-4xl font-mono text-white tabular-nums"
                  animate={{ scale: isRecording && !isPaused ? [1, 1.05, 1] : 1 }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  {formatTime(duration)}
                </motion.div>
              </div>

              <div className="h-24 flex items-end justify-center gap-1 bg-black/20 rounded-2xl p-4">
                {waveformBars.map((height, index) => (
                  <motion.div
                    key={index}
                    className="w-1 bg-gradient-to-t from-[#FFB454] to-[#5C295A] rounded-full"
                    animate={{ 
                      height: `${Math.max(4, height)}%`,
                      opacity: isRecording && !isPaused ? 1 : 0.3
                    }}
                    transition={{ duration: 0.1, ease: "easeInOut" }}
                  />
                ))}
              </div>

              <div className="flex justify-center items-center gap-4">
                {!isRecording ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startRecording}
                    className="w-20 h-20 bg-[#FFB454] hover:bg-[#FFB454]/90 rounded-full flex items-center justify-center shadow-lg shadow-[#FFB454]/30 transition-all duration-300"
                  >
                    <Icon name="Mic" className="w-8 h-8 text-[#2C143B]" />
                  </motion.button>
                ) : (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={pauseRecording}
                      className="w-16 h-16 bg-[#5C295A] hover:bg-[#5C295A]/80 rounded-full flex items-center justify-center transition-all duration-300"
                    >
                      <Icon name={isPaused ? "Play" : "Pause"} className="w-6 h-6 text-white" />
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={stopRecording}
                      className="w-16 h-16 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-all duration-300"
                    >
                      <Icon name="Square" className="w-6 h-6 text-white" />
                    </motion.button>
                  </>
                )}
              </div>

              {permission === 'denied' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-red-400 text-sm"
                >
                  Microphone access denied. Please enable it in your browser settings.
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="save"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-6"
            >
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-['Playfair_Display'] text-white">
                  Recording Saved
                </h3>
                <p className="text-[#FFB454]/80 text-sm">
                  {formatTime(duration)} • Voice Note
                </p>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Give your voice note a title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#FFB454] focus:border-transparent transition-all duration-300"
                />
                
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    disabled={!title.trim()}
                    className="flex-1 bg-[#FFB454] hover:bg-[#FFB454]/90 disabled:bg-gray-600 disabled:opacity-50 text-[#2C143B] font-medium py-3 rounded-2xl transition-all duration-300 shadow-lg shadow-[#FFB454]/30"
                  >
                    Save Note
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleRetake}
                    className="flex-1 bg-white/10 hover:bg-white/20 text-white font-medium py-3 rounded-2xl transition-all duration-300"
                  >
                    Retake
                  </motion.button>
                </div>
              </div>

              <div className="bg-black/20 rounded-2xl p-4">
                <div className="flex items-center justify-between text-sm text-white/70">
                  <span>Preview</span>
                  <span>{formatTime(duration)}</span>
                </div>
                <div className="mt-3 h-2 bg-black/30 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#FFB454] to-[#5C295A]"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}