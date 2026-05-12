import React, { useEffect, useState, useRef, useMemo } from 'react';
import './MagicalLoader.css';

export default function MagicalLoader({ duration = 5000, onComplete }) {
  const [exiting,  setExiting]  = useState(false);
  const [progress, setProgress] = useState(0);
  const startRef = useRef(Date.now());
  const rafRef   = useRef(null);

  useEffect(() => {
    const tick = () => {
      const elapsed = Date.now() - startRef.current;
      const pct     = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);
      if (pct < 100) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [duration]);

  useEffect(() => {
    const t1 = setTimeout(() => setExiting(true),           Math.max(duration - 600, 100));
    const t2 = setTimeout(() => onComplete && onComplete(), duration);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [duration, onComplete]);

  /* 60 stars — mix of sizes */
  const stars = useMemo(() => Array.from({ length: 60 }, (_, i) => {
    const big = Math.random() < 0.12;
    return {
      id:   i,
      x:    Math.random() * 100,
      y:    Math.random() * 88,
      size: big ? Math.random() * 2.2 + 2 : Math.random() * 1.3 + 0.5,
      dur:  (Math.random() * 3 + 1.5).toFixed(2),
      del:  (Math.random() * 7).toFixed(2),
      big,
    };
  }), []);

  /* Broom spark trail — positioned relative to the transparent witch image
     rendered at 200px height. Bristle center in the PNG ≈ 25% x, 75% y
     → display coords ≈ (47 px, 150 px). Sparks trail leftward. */
  const broomSparks = useMemo(() => Array.from({ length: 14 }, (_, i) => ({
    id:    i,
    x:     46 - i * 10,   // extends left from bristle area
    y:     148 + (Math.random() * 16 - 8),
    size:  Math.random() * 3.5 + 1.5,
    color: Math.random() > 0.38 ? '#FBBF24' : '#F97316',
    del:   (i * 0.07).toFixed(2),
    dur:   (Math.random() * 0.35 + 0.3).toFixed(2),
  })), []);

  return (
    <div className={`ml-overlay${exiting ? ' ml-exit' : ''}`}
      role="dialog" aria-modal="true" aria-label="Loading, please wait">

      <div className="ml-popup">
        <div className="ml-popup-topbar"/>

        <div className="ml-popup-header">
          <div className="ml-popup-title">✦ Mystical Realm ✦</div>
          <div className="ml-popup-subtitle">Weaving enchantments, please wait…</div>
        </div>

        {/* ── Night sky scene ── */}
        <div className="ml-scene" aria-hidden="true">

          {/* Stars */}
          {stars.map(s => (
            <div key={s.id} className={`ml-star${s.big ? ' ml-star-big' : ''}`}
              style={{
                left:   `${s.x}%`,
                top:    `${s.y}%`,
                width:  s.size,
                height: s.size,
                '--dur': `${s.dur}s`,
                '--del': `${s.del}s`,
              }}/>
          ))}

          {/* Moon */}
          <div className="ml-moon">
            <div className="ml-moon-crater ml-crater-a"/>
            <div className="ml-moon-crater ml-crater-b"/>
            <div className="ml-moon-crater ml-crater-c"/>
          </div>

          {/* Night clouds */}
          <div className="ml-cloud ml-cloud-1"/>
          <div className="ml-cloud ml-cloud-2"/>
          <div className="ml-cloud ml-cloud-3"/>

          {/* ── Flying witch ─────────────────────────────── */}
          {/*  Layer 1: horizontal travel across the sky     */}
          <div className="ml-witch-travel">
            {/*  Layer 2: vertical undulation (altitude wave) */}
            <div className="ml-witch-undulate">
              {/*  Layer 3: wind sway — hair & broom flutter  */}
              <div className="ml-witch-sway">

                {/* Broom spark trail */}
                {broomSparks.map(s => (
                  <div key={s.id} className="ml-broom-spark"
                    style={{
                      left:       s.x,
                      top:        s.y,
                      width:      s.size,
                      height:     s.size,
                      background: s.color,
                      boxShadow:  `0 0 ${s.size * 2}px ${s.color}`,
                      '--dur':    `${s.dur}s`,
                      '--del':    `${s.del}s`,
                    }}/>
                ))}

                <img
                  src="/witch-transparent.png"
                  alt="Witch flying on broomstick"
                  className="ml-witch-img"
                />
              </div>
            </div>
          </div>
          {/* ── End witch ── */}

        </div>
        {/* ── End scene ── */}

        <div className="ml-popup-footer">
          <div className="ml-loading-row">
            <span className="ml-loading-word">Loading</span>
            <span className="ml-dot"/>
            <span className="ml-dot"/>
            <span className="ml-dot"/>
          </div>
          <div className="ml-progress-wrap">
            <div className="ml-progress-fill" style={{ width: `${progress}%` }}/>
          </div>
          <div className="ml-progress-row">
            <span>spell progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="ml-rune-bar" aria-hidden="true">ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ</div>
        </div>
      </div>
    </div>
  );
}
