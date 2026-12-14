import { useEffect, useRef, useState } from 'react';
import { MapPin, RotateCw } from 'lucide-react';

const matrixColumns = ['0 1 1 0 1 0 0 1', '1 0 0 1 1 0 1 0', '1 1 0 0 1 1 0 1', '0 1 0 1 0 1 1 0', '1 0 1 1 0 0 1 1'];

const SiyaphiTeaser = () => {
  const [phase, setPhase] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const teaserRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const node = teaserRef.current;
    const updateMotionPreference = () => {
      setPrefersReducedMotion(motionPreference.matches);
      if (motionPreference.matches) setPhase(4);
      else setPhase(0);
    };
    updateMotionPreference();
    motionPreference.addEventListener('change', updateMotionPreference);
    if (!node) return () => motionPreference.removeEventListener('change', updateMotionPreference);

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      motionPreference.removeEventListener('change', updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    if (!isVisible || prefersReducedMotion || phase >= 4) return;
    const timer = window.setTimeout(() => {
      setPhase((current) => Math.min(current + 1, 4));
    }, phase === 1 ? 2000 : 1000);
    return () => window.clearTimeout(timer);
  }, [isVisible, phase, prefersReducedMotion]);

  const replay = () => {
    if (!prefersReducedMotion) setPhase(0);
  };

  return (
    <div
      className={`siyaphi-teaser${phase >= 4 ? ' is-idle' : ''}${isVisible ? ' is-visible' : ''}`}
      ref={teaserRef}
      data-phase={phase}
      aria-label="SIYAPHI public transport intelligence, coming soon"
    >
      <div className="teaser-matrix" aria-hidden="true">
        {matrixColumns.map((column, index) => (
          <span key={index} style={{ animationDelay: `${index * -1.7}s` }}>{column}</span>
        ))}
      </div>
      <div className="teaser-scanline" aria-hidden="true" />
      <div className="teaser-map" aria-hidden="true">
        <svg viewBox="0 0 480 190" role="presentation">
          <path className="map-road" d="M25 42 110 21 178 56 251 27 316 64 438 38M42 145 124 105 182 128 248 87 330 124 438 90M75 20 85 81 49 145M178 56 182 128M251 27 248 87 330 124M316 64 330 124M110 21 124 105M388 28 370 81 438 90" />
          <path className="route-line" d="M54 143 C99 134 107 93 164 101 S238 125 270 82 S332 55 388 33" />
          <circle className="route-marker" r="5">
            {isVisible && !prefersReducedMotion && (
              <animateMotion dur="4s" repeatCount="indefinite" path="M54 143 C99 134 107 93 164 101 S238 125 270 82 S332 55 388 33" />
            )}
          </circle>
        </svg>
        <span className="map-point map-origin"><MapPin size={17} /></span>
        <span className="map-point map-destination"><MapPin size={17} /></span>
      </div>
      <div className="teaser-content">
        <p className="teaser-terminal" aria-live="polite">
          {phase === 0 ? 'INITIALISING SYSTEM...' : phase === 1 ? 'GENERATING ROUTE...' : 'ROUTE SYSTEM READY'}
        </p>
        <p className={`teaser-brand${phase >= 2 ? ' revealed' : ''}`}>SIYAPHI</p>
        <p className="teaser-subtitle">PUBLIC TRANSPORT INTELLIGENCE</p>
        <p className={`teaser-coming${phase >= 3 ? ' revealed' : ''}`}>[ COMING SOON ]</p>
      </div>
      <span className="teaser-progress" aria-hidden="true"><i /></span>
      <button className="teaser-replay" type="button" onClick={replay} aria-label="Replay SIYAPHI animation">
        <RotateCw size={15} aria-hidden="true" /> Replay
      </button>
    </div>
  );
};

export default SiyaphiTeaser;
