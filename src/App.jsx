
import { useState, useRef } from 'react';
import Welcome from './pages/Welcome';
import PrincessPage from './pages/PrincessPage';
import Envelope from './components/Envelope';
import useScrollReveal from './hooks/useScrollReveal';
import InvitationPage from './pages/InvitationPage';
import EventDetails from './pages/EventDetails';
import Venue from './pages/Venue';
import ThankYou from './pages/ThankYou';
import MusicControl from './components/MusicControl';

function App() {
  const [isRevealed, setIsRevealed] = useState(false);

  useScrollReveal(isRevealed);
  const audioRef = useRef(null);

const handleEnvelopeOpen = () => {
  setIsRevealed(true);

  const audio = audioRef.current;

  if (audio && audio.paused) {
    audio.play().catch((error) => {
      console.log('Music playback failed:', error);
    });
  }
};

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/music/background-music.mp3"
        loop
        preload="auto"
      />

      <Welcome isRevealed={isRevealed} />
      <PrincessPage />
      <InvitationPage />
      <EventDetails />
      <Venue />
      <ThankYou />

      <MusicControl audioRef={audioRef} />

      <Envelope onOpenComplete={handleEnvelopeOpen} />
    </>
  );
}

export default App;
