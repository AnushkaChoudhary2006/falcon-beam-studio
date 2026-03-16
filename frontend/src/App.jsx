import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Dashboard from './pages/Dashboard.jsx';
import PhotoMemories from './pages/PhotoMemories.jsx';
import VoiceNotes from './pages/VoiceNotes.jsx';
import LocationMemories from './pages/LocationMemories.jsx';
import EventsMilestones from './pages/EventsMilestones.jsx';
import DocumentaryStudio from './pages/DocumentaryStudio.jsx';
import ProfileSettings from './pages/ProfileSettings.jsx';

function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/photos" element={<PhotoMemories />} />
        <Route path="/voice-notes" element={<VoiceNotes />} />
        <Route path="/locations" element={<LocationMemories />} />
        <Route path="/events" element={<EventsMilestones />} />
        <Route path="/documentary" element={<DocumentaryStudio />} />
        <Route path="/profile" element={<ProfileSettings />} />
      </Routes>
  );
}

export default App;