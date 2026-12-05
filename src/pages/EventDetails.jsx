import { CalendarDays, Clock3, UsersRound } from 'lucide-react';
import '../styles/EventDetails.css';

function EventDetails() {
  return (
    <section className="event-details-page">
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

      </div>
    </section>
  );
}

export default EventDetails;
