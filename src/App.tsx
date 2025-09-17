import React from 'react';
import Landing from './components/Landing';
import Timeline from './components/Timeline';
import LoveNotes from './components/LoveNotes';
import TreasureHunt from './components/TreasureHunt';
import LoveLetter from './components/LoveLetter';
import SurpriseBox from './components/SurpriseBox';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50">
      <Landing />
      <Timeline />
      <LoveNotes />
      <TreasureHunt />
      <LoveLetter />
      <SurpriseBox />
    </div>
  );
}

export default App;