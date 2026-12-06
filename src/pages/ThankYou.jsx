
import { Phone } from 'lucide-react';
import '../styles/ThankYou.css';

function ThankYou() {
  return (
    <section className="thankyou-page scroll-reveal">
      <div className="thankyou-content">

        <h1 className="thankyou-title scroll-reveal">
          Thank You
        </h1>

        <div className="thankyou-divider scroll-reveal delay-1">
          <span></span>
          <b>୨୧</b>
          <span></span>
        </div>

        <p className="thankyou-message scroll-reveal delay-2">
          We look forward to
          <br />
          welcoming you and sharing
          <br />
          this special occasion
          <br />
          with you.
        </p>

        <h2 className="thankyou-baby-name scroll-reveal delay-3">
          Syeda Irha Ashar
        </h2>

        <div className="thankyou-contact scroll-reveal delay-4">
          <p>For Any Queries</p>

          <a href="tel:03341891446">
            <Phone size={17} />
            03341891446
          </a>

          <span>Ashar</span>
        </div>

        <div className="thankyou-credit">
          <span>DESIGNED WITH LOVE BY</span>
          <a
            href="https://www.instagram.com/vows_invitation/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vows_Invitation ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default ThankYou;
