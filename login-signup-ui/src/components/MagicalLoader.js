import React, { useEffect, useState, useRef } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import './MagicalLoader.css';

/* ══════════════════════════════════════════════════════════
   MagicalLoader — Lottie-powered popup modal
   Props:
     duration   — ms to display (default 5000)
     onComplete — called when done
   ══════════════════════════════════════════════════════════ */
export default function MagicalLoader({ duration = 5000, onComplete }) {
  const [exiting,  setExiting]  = useState(false);
  const [progress, setProgress] = useState(0);
  const startRef = useRef(Date.now());
  const rafRef   = useRef(null);

  /* Real-time progress via RAF */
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

  /* Exit animation then fire onComplete */
  useEffect(() => {
    const t1 = setTimeout(() => setExiting(true),           Math.max(duration - 600, 100));
    const t2 = setTimeout(() => onComplete && onComplete(), duration);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [duration, onComplete]);

  const pctLabel = `${Math.round(progress)}%`;

  return (
    <div className={`ml-overlay${exiting ? ' ml-exit' : ''}`}
      role="dialog" aria-modal="true" aria-label="Loading, please wait">

      <div className="ml-popup">
        <div className="ml-popup-topbar"/>

        {/* Header */}
        <div className="ml-popup-header">
          <div className="ml-popup-title">✦ Mystical Realm ✦</div>
          <div className="ml-popup-subtitle">Weaving enchantments, please wait…</div>
        </div>

        {/* Lottie animation stage */}
        <div className="ml-lottie-stage" aria-hidden="true">
          <DotLottieReact
            src="/sandy-loading.lottie"
            loop
            autoplay
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        {/* Footer — progress */}
        <div className="ml-popup-footer">
          <div className="ml-loading-row">
            <span className="ml-loading-word">Loading</span>
            <span className="ml-dot"/>
            <span className="ml-dot"/>
            <span className="ml-dot"/>
          </div>

          <div className="ml-progress-wrap">
            <div className="ml-progress-fill"
              style={{ width: `${progress}%` }}/>
          </div>

          <div className="ml-progress-row">
            <span>spell progress</span>
            <span>{pctLabel}</span>
          </div>

          <div className="ml-rune-bar" aria-hidden="true">
            ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ
          </div>
        </div>
      </div>
    </div>
  );
}
