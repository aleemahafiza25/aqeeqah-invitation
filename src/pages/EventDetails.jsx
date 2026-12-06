import { useEffect, useState } from 'react';
import { CalendarDays, Clock3, UsersRound } from 'lucide-react';
import '../styles/EventDetails.css';

function EventDetails() {
  const calculateTimeLeft = () => {
    const difference =
      new Date('2027-01-03T16:00:00+05:00').getTime() - Date.now();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="event-details-page scroll-reveal">
      <img
  src="/assets/images/welcome-butterfly.png"
  alt=""
  className="event-details-butterfly"
  aria-hidden="true"
/>
<img
  src="/assets/images/welcome-butterfly.png"
  alt=""
  className="event-details-butterfly-left"
  aria-hidden="true"
/>
      <div className="event-details-content">

        <h2 className="event-details-title scroll-reveal">
          Event
          <span>Details</span>
        </h2>

        <div className="event-info-card scroll-reveal delay-1">
          <CalendarDays size={23} strokeWidth={1.7} />
          <div>
            <p>Sunday,</p>
            <p>3 January 2027</p>
          </div>
        </div>

        <div className="event-info-card scroll-reveal delay-2">
          <Clock3 size={23} strokeWidth={1.7} />
          <div>
            <p>4:00 PM – 6:00 PM</p>
          </div>
        </div>

        <div className="event-info-card scroll-reveal delay-3">
          <UsersRound size={23} strokeWidth={1.7} />
          <div>
            <p>Kindly join us by</p>
            <p><strong>3:45 PM</strong></p>
          </div>
        </div>

<div className="countdown-section scroll-reveal delay-4">
  <h3>Counting Down To The Celebration</h3>

  <div className="countdown-grid">
    {Object.entries(timeLeft).map(([label, value]) => (
      <div className="countdown-unit" key={label}>
        <strong>{String(value).padStart(2, '0')}</strong>
        <span>{label}</span>
      </div>
    ))}
  </div>
</div>
      </div>
    </section>
  );
}

export default EventDetails;
