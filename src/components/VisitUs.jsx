import { useLayoutEffect, useRef } from 'react';
import { createVisitUsAnimations } from '../animations/visitUsAnimations';
import './VisitUs.css';

const mapSearch = 'https://www.google.com/maps/search/?api=1&query=NOIR%20BREW%20Jaipur%20India';
const silhouettes = [
  { left: '9%', top: '27%', angle: '-30deg', size: .9 },
  { left: '88%', top: '19%', angle: '32deg', size: .65 },
  { left: '15%', top: '77%', angle: '22deg', size: .55 },
  { left: '86%', top: '73%', angle: '-42deg', size: .8 },
];

export default function VisitUs() {
  const sectionRef = useRef(null);
  useLayoutEffect(() => createVisitUsAnimations(sectionRef.current), []);

  return (
    <section id="visit" className="visit-us" ref={sectionRef} aria-labelledby="visit-heading" tabIndex={-1}>
      <div className="visit-atmosphere" aria-hidden="true">
        <div className="visit-glow-drift"><div className="visit-glow" /></div>
        <div className="visit-ring" />
        <div className="visit-mouse-layer">
          {silhouettes.map((bean, index) => (
            <span key={index} className="visit-bean-position" style={{ left: bean.left, top: bean.top }}>
              <span className="visit-bean-drift"><span className="visit-bean" style={{ '--visit-bean-angle': bean.angle, '--visit-bean-scale': bean.size }} /></span>
            </span>
          ))}
        </div>
      </div>
      <div className="visit-content">
        <p className="visit-eyebrow">VISIT NOIR BREW</p>
        <div className="visit-heading-drift">
          <h2 id="visit-heading" aria-label="Come for the coffee. Stay for the moment.">
            <span className="visit-line-mask"><span className="visit-heading-line">COME FOR <br className="visit-mobile-break" />THE COFFEE.</span></span>
            <span className="visit-line-mask"><span className="visit-heading-line visit-accent">STAY FOR <br className="visit-mobile-break" />THE MOMENT.</span></span>
          </h2>
        </div>
        <p className="visit-description">A quiet corner for slow mornings, meaningful conversations and coffee worth coming back for.</p>
        <div className="visit-details">
          <div className="visit-detail">
            <p className="visit-detail-label">FIND US</p>
            <address><span>NOIR BREW</span><br />Jaipur, India</address>
          </div>
          <div className="visit-detail">
            <p className="visit-detail-label">OPENING HOURS</p>
            <p className="visit-hours"><span>MON — SUN</span><br /><time dateTime="08:00">08:00 AM</time> — <time dateTime="22:00">10:00 PM</time></p>
          </div>
        </div>
        <div className="visit-cta-reveal">
          <a className="visit-cta" href={mapSearch} target="_blank" rel="noopener noreferrer" aria-label="Visit NOIR BREW — search Google Maps in a new tab">VISIT NOIR BREW <span aria-hidden="true">→</span></a>
        </div>
        <p className="visit-signoff">GOOD COFFEE.<br />GOOD COMPANY.<br />GOOD MOMENTS.</p>
      </div>
    </section>
  );
}
