/* eslint-disable no-magic-numbers */
"use client";

import { useMemo, useState } from "react";

type Vector = { x: number; y: number; z: number };

const DEG_RAD = Math.PI / 180;

function blochCoordinates(theta: number, phi: number): Vector {
  return {
    x: Math.sin(theta * DEG_RAD) * Math.cos(phi * DEG_RAD),
    y: Math.sin(theta * DEG_RAD) * Math.sin(phi * DEG_RAD),
    z: Math.cos(theta * DEG_RAD)
  };
}

function formatComplex(amplitude: { re: number; im: number }) {
  const re = amplitude.re.toFixed(2);
  const im = amplitude.im.toFixed(2);
  const sign = amplitude.im >= 0 ? "+" : "-";
  return `${re} ${sign} ${Math.abs(Number(im)).toFixed(2)}i`;
}

export function QubitExplorer() {
  const [theta, setTheta] = useState(45);
  const [phi, setPhi] = useState(90);

  const vector = useMemo(() => blochCoordinates(theta, phi), [theta, phi]);
  const amplitudes = useMemo(() => {
    const alpha = {
      re: Math.cos(theta * DEG_RAD / 2),
      im: 0
    };
    const beta = {
      re: Math.cos(phi * DEG_RAD) * Math.sin(theta * DEG_RAD / 2),
      im: Math.sin(phi * DEG_RAD) * Math.sin(theta * DEG_RAD / 2)
    };

    return {
      alpha,
      beta,
      probZero: Math.pow(alpha.re, 2) + Math.pow(alpha.im ?? 0, 2),
      probOne: Math.pow(beta.re, 2) + Math.pow(beta.im, 2)
    };
  }, [theta, phi]);

  return (
    <section id="playground" className="section section--accent">
      <header className="section__header">
        <p className="section__eyebrow">Qubit sandbox</p>
        <h2>Manipulate a qubit and watch the Bloch vector respond in real time.</h2>
        <p className="section__description">
          Adjust the polar (θ) and azimuthal (φ) angles to explore superposition and phase. Track how amplitudes and
          measurement probabilities evolve as you move across the Bloch sphere.
        </p>
      </header>

      <div className="explorer">
        <div className="explorer__visual">
          <svg viewBox="-1.1 -1.1 2.2 2.2" className="explorer__bloch" role="img" aria-label="Bloch sphere illustration">
            <defs>
              <linearGradient id="sphereGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7d5bff" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#00e1d9" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <circle cx="0" cy="0" r="1" fill="url(#sphereGradient)" stroke="rgba(241,244,255,0.2)" strokeWidth="0.01" />
            <circle cx="0" cy="0" r="1" fill="none" stroke="rgba(241,244,255,0.3)" strokeWidth="0.008" strokeDasharray="0.05 0.03" />
            <line x1="-1.05" y1="0" x2="1.05" y2="0" stroke="rgba(241,244,255,0.25)" strokeWidth="0.01" />
            <line x1="0" y1="-1.05" x2="0" y2="1.05" stroke="rgba(241,244,255,0.25)" strokeWidth="0.01" />
            <line
              x1={0}
              y1={0}
              x2={vector.x}
              y2={-vector.z}
              stroke="#00e1d9"
              strokeWidth="0.03"
              strokeLinecap="round"
            />
            <circle cx={vector.x} cy={-vector.z} r="0.05" fill="#00e1d9" />
          </svg>
        </div>

        <div className="explorer__controls">
          <div className="control">
            <div className="control__label">
              <span>Polar angle θ</span>
              <span>{theta.toFixed(0)}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={180}
              value={theta}
              onChange={(event) => setTheta(Number(event.target.value))}
            />
            <p className="control__description">
              θ rotates the state between |0⟩ at the north pole and |1⟩ at the south pole.
            </p>
          </div>

          <div className="control">
            <div className="control__label">
              <span>Azimuthal angle φ</span>
              <span>{phi.toFixed(0)}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              value={phi}
              onChange={(event) => setPhi(Number(event.target.value))}
            />
            <p className="control__description">φ twists the phase of |1⟩, changing interference and measurement bias.</p>
          </div>

          <div className="state-readout">
            <div>
              <h3>|ψ⟩ amplitudes</h3>
              <p>
                |ψ⟩ = α|0⟩ + β|1⟩ with α = {formatComplex(amplitudes.alpha)} and β = {formatComplex(amplitudes.beta)}
              </p>
            </div>
            <div className="state-readout__grid">
              <div>
                <span className="state-readout__label">P(0)</span>
                <span className="state-readout__value">{amplitudes.probZero.toFixed(2)}</span>
              </div>
              <div>
                <span className="state-readout__label">P(1)</span>
                <span className="state-readout__value">{amplitudes.probOne.toFixed(2)}</span>
              </div>
              <div>
                <span className="state-readout__label">X</span>
                <span className="state-readout__value">{vector.x.toFixed(2)}</span>
              </div>
              <div>
                <span className="state-readout__label">Y</span>
                <span className="state-readout__value">{vector.y.toFixed(2)}</span>
              </div>
              <div>
                <span className="state-readout__label">Z</span>
                <span className="state-readout__value">{vector.z.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
