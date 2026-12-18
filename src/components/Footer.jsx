import { useLayoutEffect, useRef } from 'react';
import { createFooterAnimations } from '../animations/footerAnimations';
import './Footer.css';

const navigation = [
  { label: 'Home', href: '#main' },
  { label: 'Our Story', href: '#story' },
  { label: 'Signature Coffee', href: '#signature-coffee' },
  { label: 'The Process', href: '#bean-to-cup' },
  { label: 'Visit Us', href: '#visit' },
];
const socials = ['Instagram', 'LinkedIn', 'GitHub'];

function navigateSection(event) {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches
    || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const href = event.currentTarget.getAttribute('href');
  const target = document.querySelector(href);
  if (!target) return;
  // Explicitly avoid smooth scrolling even if ScrollTrigger restored an inline
  // scroll-behavior value while the motion preference changed.
  event.preventDefault();
  window.history.pushState(null, '', href);
  target.scrollIntoView({ behavior: 'instant', block: 'start' });
}

export default function Footer() {
  const footerRef = useRef(null);
  useLayoutEffect(() => createFooterAnimations(footerRef.current), []);

  return (
    <footer className="site-footer" ref={footerRef} aria-label="NOIR BREW footer">
      <div className="footer-atmosphere" aria-hidden="true">
        <div className="footer-glow" />
        <div className="footer-ring-drift"><div className="footer-ring" /></div>
      </div>
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-wordmark-mask"><h2 className="footer-wordmark">NOIR BREW</h2></div>
          <p className="footer-tagline">COFFEE THAT MOVES YOU.</p>
        </div>
        <div className="footer-columns">
          <nav className="footer-column" aria-labelledby="footer-explore-title">
            <h3 id="footer-explore-title">EXPLORE</h3>
            <ul>{navigation.map(link => <li key={link.href}><a className="footer-link" href={link.href} onClick={navigateSection}>{link.label}</a></li>)}</ul>
          </nav>
          <div className="footer-column">
            <h3>VISIT</h3>
            <address>Jaipur, India</address>
          </div>
          <div className="footer-column">
            <h3>OPEN</h3>
            <p className="footer-hours">MON — SUN<br /><time dateTime="08:00">08:00 AM</time> — <time dateTime="22:00">10:00 PM</time></p>
          </div>
          <nav className="footer-column footer-socials" aria-labelledby="footer-follow-title">
            <h3 id="footer-follow-title">FOLLOW</h3>
            <ul>{socials.map(name => (
              <li key={name}>
                <a className="footer-link footer-social-link" href="#footer-follow-title" aria-disabled="true" aria-label={`${name} — link coming soon`} title={`${name} link coming soon`} onClick={event => event.preventDefault()}>{name}<span aria-hidden="true">↗</span></a>
              </li>
            ))}</ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© 2026 NOIR BREW. ALL RIGHTS RESERVED.</p>
          <p>CRAFTED WITH COFFEE &amp; CODE.</p>
        </div>
      </div>
    </footer>
  );
}
