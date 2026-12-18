import { useRef, useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  function handleKeyDown(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggleRef.current?.focus();
    }
  }
  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <a className="wordmark" href="#main" aria-label="NOIR BREW home">NOIR BREW<span aria-hidden="true">®</span></a>
      <button ref={toggleRef} className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}><span /><span /></button>
      <nav id="primary-navigation" className={`navigation${open ? ' is-open' : ''}`} aria-label="Primary navigation">
        <a href="#signature-coffee" onClick={() => setOpen(false)}>MENU</a>
        <a href="#story" onClick={() => setOpen(false)}>STORY</a>
        <a href="#visit" onClick={() => setOpen(false)}>VISIT</a>
      </nav>
    </header>
  );
}
