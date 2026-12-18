import { useLayoutEffect, useRef, useState } from 'react';
import { createSignatureAnimations } from '../animations/signatureAnimations';
import './SignatureCoffee.css';

const coffees = [
  {
    id: 'espresso', name: 'Espresso', price: 180, accent: 'COPPER / 01',
    description: 'Bold, rich and intensely aromatic.',
    note: 'A small cup. A full expression. Take a moment with its rich aroma before your first sip.',
  },
  {
    id: 'latte', name: 'Velvet Latte', price: 220, accent: 'CREMA / 02',
    description: 'Smooth espresso balanced with silky steamed milk.',
    note: 'Espresso meets a softer rhythm. Silky milk brings a gentle balance to every sip.',
  },
  {
    id: 'mocha', name: 'Dark Mocha', price: 240, accent: 'CACAO / 03',
    description: 'Deep chocolate, espresso and a subtle roasted finish.',
    note: 'Linger a little longer. Deep chocolate gives way to the quiet warmth of roasted coffee.',
  },
];

function CoffeeCard({ coffee }) {
  const [expanded, setExpanded] = useState(false);
  const detailId = `coffee-note-${coffee.id}`;
  return (
    <div className="coffee-card-reveal">
      <article className={`signature-card signature-card--${coffee.id}`} aria-labelledby={`coffee-name-${coffee.id}`}>
        <div className="card-glow" aria-hidden="true" />
        <div className="card-edition" aria-hidden="true"><span>NOIR / HOUSE SELECTION</span><span>{coffee.accent}</span></div>
        <div className="card-visual" aria-hidden="true">
          <div className="cup-composition">
            <div className="coffee-saucer" />
            <div className="cup-handle" />
            <div className="coffee-cup"><div className="coffee-surface"><span className="coffee-finish" /></div></div>
          </div>
        </div>
        <div className="card-content">
          <h3 id={`coffee-name-${coffee.id}`}>{coffee.name}</h3>
          <p className="card-description">{coffee.description}</p>
          <div className="card-bottom">
            <span className="coffee-price" aria-label={`${coffee.price} rupees`}>₹{coffee.price}</span>
            <button className="coffee-discover" type="button" aria-expanded={expanded} aria-controls={detailId} aria-label={`${expanded ? 'Close' : 'Discover'} ${coffee.name} tasting note`} onClick={() => setExpanded(!expanded)}>
              {expanded ? 'CLOSE' : 'DISCOVER'} <span aria-hidden="true">{expanded ? '−' : '→'}</span>
            </button>
          </div>
          <div className="coffee-note" id={detailId} hidden={!expanded}><p>{coffee.note}</p></div>
        </div>
      </article>
    </div>
  );
}

export default function SignatureCoffee() {
  const sectionRef = useRef(null);
  useLayoutEffect(() => createSignatureAnimations(sectionRef.current), []);
  return (
    <section id="signature-coffee" className="signature-coffee" ref={sectionRef} aria-labelledby="signature-heading" tabIndex={-1}>
      <div className="signature-inner">
        <header className="signature-header">
          <div>
            <p className="signature-eyebrow">OUR SIGNATURES</p>
            <h2 id="signature-heading" aria-label="Crafted for your moment.">
              <span className="signature-line-mask"><span className="signature-heading-line">CRAFTED FOR</span></span>
              <span className="signature-line-mask"><span className="signature-heading-line signature-accent">YOUR MOMENT.</span></span>
            </h2>
          </div>
          <p className="signature-description">From bold espresso to silky milk coffee,<br className="signature-desktop-break" /> discover a few of our house favorites.</p>
        </header>
        <div className="signature-grid">{coffees.map(coffee => <CoffeeCard key={coffee.id} coffee={coffee} />)}</div>
      </div>
    </section>
  );
}
