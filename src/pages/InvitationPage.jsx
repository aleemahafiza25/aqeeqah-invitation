
import '../styles/InvitationPage.css';

function InvitationPage() {
  return (
    <section className="invitation-page scroll-reveal">
      <div className="invitation-content">

        <p className="invitation-intro scroll-reveal">
          With the blessings of Almighty Allah
        </p>


        <h2 className="invitation-title scroll-reveal delay-1">
          You Are Cordially Invited
        </h2>

        <div className="invitation-message scroll-reveal delay-2">
          <p>Together with their families,</p>
          <p className="parents-names">Ashar and Rimza</p>
          <p>joyfully invite you to celebrate</p>
          <p>the Aqeeqah of their beloved daughter</p>
        </div>

        <div className="gold-divider scroll-reveal delay-2">
          <span></span>
          <b>✥</b>
          <span></span>
        </div>

        <h1 className="invitation-baby-name scroll-reveal delay-3">
          Syeda Irha Ashar
        </h1>

        <div className="gold-divider scroll-reveal delay-3">
          <span></span>
          <b>✥</b>
          <span></span>
        </div>

        <p className="invitation-closing scroll-reveal delay-4">
          Your presence and duas will make
          <br />
          this occasion even more special.
        </p>


      </div>
    </section>
  );
}

export default InvitationPage;
