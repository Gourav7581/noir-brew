import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createThePerfectPourAnimations } from '../animations/thePerfectPourAnimations';
import './ThePerfectPour.css';

export default function ThePerfectPour() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const frameRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useLayoutEffect(() => createThePerfectPourAnimations(sectionRef.current), []);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const video = videoRef.current;
    const syncPreference = () => {
      if (preference.matches) video.pause();
      else video.play()?.catch(() => setPlaying(false));
    };
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  function experiencePour() {
    const video = videoRef.current;
    if (video.readyState > 0) video.currentTime = 0;
    video.play()?.catch(() => setPlaying(false));
    frameRef.current.focus({ preventScroll: true });
    frameRef.current.scrollIntoView({
      block: 'nearest',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  function toggleMotion() {
    const video = videoRef.current;
    if (video.paused) video.play()?.catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <section id="perfect-pour" className="perfect-pour" ref={sectionRef} aria-labelledby="pour-heading">
      <div className="pour-layout">
        <div className="pour-copy">
          <p className="pour-eyebrow">THE PERFECT POUR</p>
          <h2 id="pour-heading" aria-label="Where patience becomes flavor.">
            {['WHERE', 'PATIENCE', 'BECOMES', 'FLAVOR.'].map((line, index) => (
              <span key={line} className="pour-line-mask"><span className={`pour-heading-line${index === 3 ? ' pour-accent' : ''}`}>{line}</span></span>
            ))}
          </h2>
          <p className="pour-description">Every pour has a rhythm. The right extraction, the right temperature, and a little patience turn simple ingredients into something worth slowing down for.</p>
          <div className="pour-actions">
            <button type="button" className="pour-cta" onClick={experiencePour} disabled={unavailable} aria-controls="espresso-pour-video">EXPERIENCE THE POUR <span aria-hidden="true">↗</span></button>
            {!unavailable && <button type="button" className="pour-motion-toggle" onClick={toggleMotion} aria-controls="espresso-pour-video" aria-label={playing ? 'Pause espresso pouring video' : 'Play espresso pouring video'}>{playing ? 'PAUSE MOTION' : 'RESUME MOTION'}</button>}
          </div>
          <p className="pour-signature">CRAFTED SLOWLY. SERVED BEAUTIFULLY.</p>
        </div>
        <div className="pour-visual">
          <div className="pour-glow" aria-hidden="true" />
          <div className="pour-parallax">
            <div className="pour-follow">
              <div className="pour-frame" id="pour-film" ref={frameRef} tabIndex={-1} role="group" aria-label="Espresso poured slowly into a ceramic coffee cup">
                <div className="pour-film-scale">
                  <video id="espresso-pour-video" ref={videoRef} src="/videos/espresso-pour.mp4" autoPlay muted loop playsInline preload="metadata" controls={false} disablePictureInPicture aria-hidden="true" tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setUnavailable(true)} />
                </div>
                {unavailable && <p className="pour-unavailable" role="status">A moment worth waiting for.<br /><span>The film is currently unavailable.</span></p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
