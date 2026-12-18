import { useLayoutEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import SignatureCoffee from './components/SignatureCoffee';
import BeanToCup from './components/BeanToCup';
import ThePerfectPour from './components/ThePerfectPour';
import VisitUs from './components/VisitUs';
import Footer from './components/Footer';
import { createHeroAnimations } from './animations/heroAnimations';
import { createStoryAnimations } from './animations/storyAnimations';
import './App.css';
export default function App() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const cleanupHero = createHeroAnimations(root.current);
    const cleanupStory = createStoryAnimations(root.current);
    return () => { cleanupStory(); cleanupHero(); };
  }, []);
  return <div ref={root} className="noir-page"><a className="skip-link" href="#main">Skip to content</a><Navbar /><main id="main"><Hero /><OurStory /><SignatureCoffee /><BeanToCup /><ThePerfectPour /><VisitUs /></main><Footer /></div>;
}
