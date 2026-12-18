import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const video = videoRef.current;
    const updatePlayback = () => {
      if (preference.matches) video.pause();
      else video.play()?.catch(() => setPlaying(false));
    };
    updatePlayback();
    preference.addEventListener('change', updatePlayback);
    return () => preference.removeEventListener('change', updatePlayback);
  }, []);
  function togglePlayback() {
    const video = videoRef.current;
    if (video.paused) video.play()?.catch(() => setPlaying(false));
    else video.pause();
  }
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-composition">
        <div className="hero-content">
          <p className="eyebrow">SPECIALTY COFFEE <span aria-hidden="true">·</span> EST. 2026</p>
          <div className="heading-scroll"><h1 id="hero-heading" aria-label="Coffee that moves you.">
            <span className="line-mask"><span className="heading-line">COFFEE</span></span>
            <span className="line-mask"><span className="heading-line">THAT</span></span>
            <span className="line-mask"><span className="heading-line heading-accent">MOVES YOU.</span></span>
          </h1></div>
          <p className="hero-description">Specialty coffee crafted slowly,<br />served beautifully.</p>
          <div className="cta-reveal"><a className="coffee-cta" href="#coffee-visual">EXPLORE OUR COFFEE <span aria-hidden="true">↗</span></a></div>
        </div>
        <div id="coffee-visual" className="coffee-visual" tabIndex="-1" aria-label="Our coffee in motion">
          <div className="coffee-glow" aria-hidden="true" />
          <div className="video-scroll"><div className="video-entrance"><div className="video-follow">
            <video ref={videoRef} className="coffee-video" src="/videos/coffee-hero.mp4" autoPlay loop muted playsInline controls={false} disablePictureInPicture aria-hidden="true" tabIndex="-1" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setUnavailable(true)} />
          </div></div></div>
          <div className="visual-caption"><span>THE ART OF THE EVERYDAY.</span>{!unavailable && <button className="playback-toggle" type="button" onClick={togglePlayback} aria-label={playing ? 'Pause coffee video' : 'Play coffee video'}>{playing ? 'PAUSE Ⅱ' : 'PLAY ▷'}</button>}</div>
          {unavailable && <p className="video-message">A moment of stillness.</p>}
        </div>
      </div>
      <div className="hero-bottom"><span className="scroll-cue">SCROLL TO DISCOVER <span aria-hidden="true">↓</span></span><span className="hero-note">SLOWLY CRAFTED. DEEPLY FELT.</span></div>
    </section>
  );
}
