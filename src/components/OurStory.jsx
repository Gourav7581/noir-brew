import './OurStory.css';

export default function OurStory() {
  return (
    <section id="story" className="our-story" aria-labelledby="story-heading" tabIndex={-1}>
      <div className="story-glow" aria-hidden="true" />
      <div className="story-inner">
        <div className="story-introduction">
          <p className="story-eyebrow">OUR STORY</p>
          <span className="story-rule" aria-hidden="true" />
          <h2 id="story-heading" aria-label="Great coffee is never rushed.">
            <span className="story-line-mask"><span className="story-heading-line">GREAT COFFEE</span></span>
            <span className="story-line-mask"><span className="story-heading-line">IS NEVER</span></span>
            <span className="story-line-mask"><span className="story-heading-line story-accent">RUSHED.</span></span>
          </h2>
        </div>
        <div className="story-details">
          <p className="story-copy">At NOIR BREW, we believe great coffee deserves time.
            From carefully selected beans to the final pour,
            every detail is crafted slowly and intentionally.</p>
          <p className="story-statement">Slow mornings.<br />Thoughtful roasting.<br />Beautiful coffee.</p>
        </div>
      </div>
    </section>
  );
}
