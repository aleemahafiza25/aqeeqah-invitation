
import { useState, useEffect } from 'react';
import { Music2, Pause, Play } from 'lucide-react';
import '../styles/MusicControl.css';

function MusicControl({ audioRef }) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateState = () => {
      setIsPlaying(!audio.paused);
    };

    audio.addEventListener('play', updateState);
    audio.addEventListener('pause', updateState);
    audio.addEventListener('ended', updateState);

    return () => {
      audio.removeEventListener('play', updateState);
      audio.removeEventListener('pause', updateState);
      audio.removeEventListener('ended', updateState);
    };
  }, [audioRef]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.log('Music playback failed:', error);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <button
      className="music-control"
      onClick={toggleMusic}
      aria-label={isPlaying ? 'Pause music' : 'Play music'}
    >
{isPlaying ? <Pause size={21} /> : <Play size={21} />}
    </button>
  );
}

export default MusicControl;
