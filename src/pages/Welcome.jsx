
import '../styles/Welcome.css';

function Welcome({ isRevealed }) {
  return (
    <main className={`welcome-page ${isRevealed ? 'show-content' : ''}`}>
<div className="welcome-frame">

  <img
    src="/assets/images/welcome-butterfly.png"
    alt=""
    className="welcome-butterfly"
    aria-hidden="true"
  />

<div className="welcome-petals" aria-hidden="true">
  <span className="petal petal-one"></span>
  <span className="petal petal-two"></span>
  <span className="petal petal-three"></span>
  <span className="petal petal-four"></span>
</div>

  <div className="welcome-content">

    

<p className="welcome-bismillah">
  ﷽
</p>

          <h1 className="welcome-title">
            Aqeeqah
            <span>Celebration</span>
          </h1>

          <div className="welcome-divider">
            <span></span>
            <b className="welcome-bow">🎀</b>
            <span></span>
          </div>

          <p className="welcome-description">
            Join us in the joyous
            <br />
            Aqeeqah of our little princess
          </p>

<div className="scroll-indicator">
  <span>SCROLL TO EXPLORE</span>
  <div className="scroll-line"></div>
</div>

        </div>

      </div>
    </main>
  );
}

export default Welcome;
