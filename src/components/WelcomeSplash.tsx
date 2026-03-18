import React, { useEffect, useState } from 'react';
import './WelcomeSplash.css';

interface Props {
  onDone: () => void;
}

const CHARS = '01アイウエオカキクケコサシスセソタチツテトナ'.split('');
const COLS  = 14;

const MatrixCol: React.FC<{ left: number }> = ({ left }) => {
  const chars = Array.from({ length: 28 }, () =>
    CHARS[Math.floor(Math.random() * CHARS.length)]
  ).join('\n');
  const spd = (3 + Math.random() * 5).toFixed(2);
  const dly = (Math.random() * 8).toFixed(2);
  return (
    <div
      className="matrix-col"
      style={{ left: `${left}%`, '--spd': spd, '--dly': dly } as React.CSSProperties}
    >
      {chars}
    </div>
  );
};

const STATUS_MSGS = [
  'AUTENTICANDO USUÁRIO...',
  'CARREGANDO MÓDULOS...',
  'INICIALIZANDO DATABASE...',
  'ACESSO CONCEDIDO.',
];

const WelcomeSplash: React.FC<Props> = ({ onDone }) => {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [statusIdx, setStatusIdx] = useState(0);

  useEffect(() => {
    const t0 = setTimeout(() => setVisible(true), 80);

    STATUS_MSGS.forEach((_, i) => {
      setTimeout(() => setStatusIdx(i), 300 + i * 480);
    });

    const t1 = setTimeout(() => setExiting(true), 2800);
    const t2 = setTimeout(() => onDone(), 3350);
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div className={`welcome-splash ${exiting ? 'welcome-splash--exit' : ''}`}>

      {/* Corner brackets */}
      <div className="welcome-splash__corner welcome-splash__corner--tl" />
      <div className="welcome-splash__corner welcome-splash__corner--tr" />
      <div className="welcome-splash__corner welcome-splash__corner--bl" />
      <div className="welcome-splash__corner welcome-splash__corner--br" />

      {/* Matrix rain */}
      <div className="welcome-splash__matrix">
        {Array.from({ length: COLS }, (_, i) => (
          <MatrixCol key={i} left={(i / COLS) * 100 + Math.random() * 4} />
        ))}
      </div>

      {/* Main content */}
      <div className={`welcome-splash__content ${visible ? 'welcome-splash__content--visible' : ''}`}>
        <div className="welcome-splash__sys">// AGENDA.SYS v1.0 — SYNTHHIVE</div>

        <div className="welcome-splash__greeting">&gt; WELCOME BACK,</div>
        <div className="welcome-splash__name">V</div>

        <div className="welcome-splash__line" />

        <div className="welcome-splash__sub">
          <em>ACESSO</em> AUTORIZADO — MODO OPERACIONAL
        </div>

        <div className="welcome-splash__status">
          &gt; <span>{STATUS_MSGS[statusIdx]}</span>
        </div>

        <div className="welcome-splash__bar-wrap">
          <div className="welcome-splash__bar-fill" />
        </div>
      </div>
    </div>
  );
};

export default WelcomeSplash;
