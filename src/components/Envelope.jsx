
import { useState } from 'react';
import '../styles/Envelope.css';

function Envelope({ onOpenComplete }) {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;

    onOpenComplete?.();
    setIsOpening(true);
  };

  if (isOpened) return null;

  return (
    <div
      className={`envelope-overlay ${isOpening ? 'is-opening' : ''}`}
      onClick={handleOpen}
    >
      <img
        src="/assets/images/envelope-left.png"
        alt=""
        className="envelope-half envelope-left"
      />

      <img
        src="/assets/images/envelope-right.png"
        alt=""
        className="envelope-half envelope-right"
        onTransitionEnd={() => {
          setIsOpened(true);
        }}
      />

      {!isOpening && (
        <p className="envelope-tap">
          TAP TO OPEN
        </p>
      )}
    </div>
  );
}

export default Envelope;
