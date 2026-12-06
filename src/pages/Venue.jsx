import { MapPin, Phone } from 'lucide-react';
import '../styles/Venue.css';

function Venue() {
  return (
    <section className="venue-page scroll-reveal">
      <div className="venue-content">

        <h2 className="venue-title scroll-reveal">
          Venue
        </h2>
        <div className="venue-address scroll-reveal delay-2">
          <MapPin size={21} />
<p>
  Chaupal Desi Exotic Buffet <br />
  Sea View.
</p>
        </div>
        <div className="venue-map-card scroll-reveal delay-1">
          <iframe
            title="Chaupal Desi Exotic Buffet Sea View Map"
            src="https://www.google.com/maps?q=Chaupal+Desi+Exotic+Buffet,+Sea+View+Road,+Abdul+Sattar+Edhi+Avenue,+Phase+6,+DHA,+Karachi&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

<a
  className="venue-map-link scroll-reveal delay-3"
  href="https://maps.app.goo.gl/2oydkyafNU2wrfs5A?g_st=ic"
  target="_blank"
  rel="noopener noreferrer"
>
  <MapPin size={17} />
  View on Map
</a>



      </div>
    </section>
  );
}

export default Venue;
