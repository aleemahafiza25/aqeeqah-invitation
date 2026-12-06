import '../styles/PrincessPage.css';

function PrincessPage() {
  return (
    <section className="princess-page scroll-reveal">
      <div className="princess-content">

        <div className="princess-heading scroll-reveal">
          <h2>
            Meet Our
            <span>Little Princess</span>
          </h2>

          <div className="princess-bow scroll-reveal delay-2">
            ୨୧
          </div>
        </div>

        <div className="princess-name scroll-reveal delay-1">
          <span>Syeda</span>
          <h1>Irha Ashar</h1>

          <div className="princess-name-divider">
            <span></span>
            <b>୨୧</b>
            <span></span>
          </div>
        </div>

        <p className="princess-parents scroll-reveal delay-2">
          Daughter of
          <span>Ashar and Rimza</span>
        </p>

      </div>
    </section>
  );
}

export default PrincessPage;

