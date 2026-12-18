import { useLayoutEffect, useRef } from 'react';
import { createBeanToCupAnimations } from '../animations/beanToCupAnimations';
import './BeanToCup.css';

const stages = [
  { name: 'SELECT', phase: 'select', copy: 'Carefully sourced beans with distinct character.' },
  { name: 'ROAST', phase: 'roast', copy: 'Slow roasting brings out depth, aroma and balance.' },
  { name: 'BREW', phase: 'brew', copy: 'Precision, patience and the right extraction.' },
  { name: 'ENJOY', phase: 'enjoy', copy: 'Everything comes together in the final cup.' },
];
const beans = [
  { x: .24, y: .24, angle: -35, size: 1 },
  { x: .68, y: .18, angle: 32, size: .72 },
  { x: .83, y: .45, angle: -24, size: .88 },
  { x: .67, y: .76, angle: 57, size: 1.08 },
  { x: .26, y: .78, angle: -58, size: .76 },
  { x: .13, y: .49, angle: 18, size: .62 },
  { x: .46, y: .45, angle: 42, size: 1.2 },
];

function JourneyVisual({ phase = 'journey', inline = false }) {
  const visibleBeans = phase === 'enjoy' ? [] : inline ? beans.slice(0, phase === 'brew' ? 2 : 3) : beans;
  return (
    <div className={`process-visual process-visual--${phase}${inline ? ' process-inline-visual' : ' process-main-visual'}`} aria-hidden="true">
      <div className="process-ambient" />
      <div className="process-heat" />
      <div className="process-orbit" />
      {visibleBeans.map((bean, index) => (
        <span key={index} className="process-bean" data-x={bean.x} data-y={bean.y} style={{ left: `${bean.x * 100}%`, top: `${bean.y * 100}%`, '--bean-angle': `${bean.angle}deg`, '--bean-size': bean.size }} />
      ))}
      <div className="process-brew-ring" />
      <div className="journey-cup">
        <div className="journey-steam"><i /><i /><i /></div>
        <div className="journey-saucer" />
        <div className="journey-handle" />
        <div className="journey-bowl" />
        <div className="journey-coffee"><span /></div>
      </div>
      <span className="process-visual-caption">CHARACTER, IN EVERY CUP.</span>
    </div>
  );
}

export default function BeanToCup() {
  const sectionRef = useRef(null);
  useLayoutEffect(() => createBeanToCupAnimations(sectionRef.current), []);
  return (
    <section id="bean-to-cup" className="bean-process" ref={sectionRef} aria-labelledby="process-heading">
      <div className="process-scene">
        <div className="process-copy">
          <header className="process-header">
            <p className="process-eyebrow">THE NOIR BREW PROCESS</p>
            <h2 id="process-heading" aria-label="From bean to cup.">FROM BEAN<br /><span>TO CUP.</span></h2>
            <p className="process-intro">Every great cup begins long before the first sip.
              We carefully select, roast and brew every bean
              to preserve its character.</p>
          </header>
          <ol className="process-steps" aria-label="The four stages of our coffee process">
            {stages.map((stage, index) => (
              <li className="process-step" key={stage.phase} data-stage={stage.phase}>
                <div className="process-step-text">
                  <span className="process-number" aria-hidden="true">0{index + 1}<span className="process-indicator-line" /></span>
                  <div><h3>{stage.name}</h3><p>{stage.copy}</p></div>
                </div>
                <JourneyVisual phase={stage.phase} inline />
              </li>
            ))}
          </ol>
        </div>
        <JourneyVisual />
      </div>
    </section>
  );
}
