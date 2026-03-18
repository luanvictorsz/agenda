import React, { useEffect, useState } from 'react';
import './BrandSplash.css';

interface Props {
  onDone: () => void;
}

const BrandSplash: React.FC<Props> = ({ onDone }) => {
  const [phase, setPhase] = useState<'enter' | 'hold' | 'exit'>('enter');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('hold'), 100);
    const t2 = setTimeout(() => setPhase('exit'), 2200);
    const t3 = setTimeout(() => onDone(), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <div className={`brand-splash brand-splash--${phase}`}>
      <div className="brand-splash__hex-grid">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className="brand-hex" style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>

      <div className="brand-splash__content">
        <div className="brand-logo-wrap">
          <div className="brand-logo-glow" />
          <img
            src="/SynthHive.png"
            alt="SynthHive"
            className="brand-logo-img"
          />
        </div>
        <h1 className="brand-name">SynthHive</h1>
        <div className="brand-divider">
          <span className="brand-divider__line" />
          <span className="brand-divider__hex">⬡</span>
          <span className="brand-divider__line" />
        </div>
        <p className="brand-tagline"></p>
      </div>
    </div>
  );
};

export default BrandSplash;
