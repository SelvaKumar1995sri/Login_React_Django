import React, { useMemo, useEffect, useState, useRef } from 'react';
import './MagicalLoader.css';

/* ── Sorting Hat SVG ─────────────────────────────────────
   Dark brown leather hat, bent-cone silhouette, fold lines,
   wide brim, gold buckle — like the Hogwarts Sorting Hat.
─────────────────────────────────────────────────────────── */
function WitchHatSVG() {
  return (
    <svg viewBox="0 0 180 190" width="155" height="165"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="hatMain" x1="25%" y1="0%" x2="75%" y2="100%">
          <stop offset="0%"   stopColor="#4A2210"/>
          <stop offset="50%"  stopColor="#2A1208"/>
          <stop offset="100%" stopColor="#160A04"/>
        </linearGradient>
        <linearGradient id="hatShadeL" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="rgba(0,0,0,0.55)"/>
          <stop offset="100%" stopColor="rgba(0,0,0,0)"/>
        </linearGradient>
        <linearGradient id="hatShadeR" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="rgba(0,0,0,0)"/>
          <stop offset="100%" stopColor="rgba(0,0,0,0.45)"/>
        </linearGradient>
        <radialGradient id="brimGrad" cx="50%" cy="30%" r="65%">
          <stop offset="0%"   stopColor="#3D1C0C"/>
          <stop offset="100%" stopColor="#120804"/>
        </radialGradient>
        <filter id="hatDepth">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
          <feFlood floodColor="#080402" floodOpacity="0.45" result="color"/>
          <feComposite in="color" in2="blur" operator="in" result="shadow"/>
          <feMerge><feMergeNode in="shadow"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Drop shadow beneath brim */}
      <ellipse cx="90" cy="154" rx="58" ry="9" fill="rgba(0,0,0,0.28)"/>

      {/* Wide brim */}
      <ellipse cx="90" cy="143" rx="74" ry="18" fill="#120804"/>
      <ellipse cx="90" cy="140" rx="72" ry="16" fill="url(#brimGrad)"/>
      <path d="M21,140 Q90,128 159,140"
        stroke="rgba(110,55,18,0.28)" strokeWidth="1.5" fill="none"/>
      <ellipse cx="90" cy="138" rx="46" ry="9" fill="rgba(0,0,0,0.36)"/>

      {/* Hat body — bent cone (Sorting Hat silhouette) */}
      <path d="
        M42,133 Q54,106 62,83 Q68,63 70,50 Q72,37 76,25 Q79,15 83,12
        Q87,8  90,11 Q94,14 91,24 Q88,34 93,47 Q99,59 111,73
        Q122,87 132,107 Q136,119 138,133 Z
      " fill="url(#hatMain)" filter="url(#hatDepth)"/>

      {/* Left shadow panel */}
      <path d="
        M42,133 Q54,106 62,83 Q68,63 70,50 Q72,37 76,25 Q79,15 83,12
        L80,18 Q76,29 74,43 Q70,62 66,83 Q58,109 50,131 Z
      " fill="url(#hatShadeL)"/>

      {/* Right shadow panel */}
      <path d="
        M119,131 Q128,110 130,92 Q125,76 116,63
        L91,24 Q88,34 93,47 Q99,59 111,73 Q122,87 132,107 Q136,119 138,133 Z
      " fill="url(#hatShadeR)"/>

      {/* Leather fold / crease lines */}
      <path d="M80,18 Q70,39 64,63 Q56,89 46,123"
        stroke="rgba(90,42,12,0.65)" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      <path d="M91,17 Q101,39 109,63 Q117,89 129,119"
        stroke="rgba(8,4,2,0.45)" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M58,83 Q76,77 92,79 Q108,81 120,77"
        stroke="rgba(88,42,12,0.5)" strokeWidth="1.7" fill="none" strokeLinecap="round"/>
      <path d="M50,109 Q70,103 90,105 Q110,107 128,103"
        stroke="rgba(88,42,12,0.38)" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
      <path d="M70,51 Q79,45 87,48 Q92,51 90,57"
        stroke="rgba(100,48,14,0.48)" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M64,71 Q68,67 72,69"
        stroke="rgba(100,50,14,0.42)" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
      <path d="M108,71 Q112,68 116,70"
        stroke="rgba(8,4,2,0.36)" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
      <path d="M82,21 Q85,18 88,20 Q90,22 88,25"
        stroke="rgba(80,38,10,0.42)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

      {/* Strap at base */}
      <path d="M42,122 Q90,118 138,122 L138,131 Q90,135 42,131 Z" fill="#1A0A05"/>
      <path d="M42,122 Q90,118 138,122"
        stroke="rgba(120,60,20,0.2)" strokeWidth="1" fill="none"/>

      {/* Gold buckle */}
      <rect x="78" y="123" width="24" height="10" rx="2.5" fill="#C9A84C"/>
      <rect x="81" y="126" width="18" height="4"  rx="1.5" fill="#1A0A05"/>
      <rect x="78" y="123" width="24" height="4"  rx="2.5" fill="rgba(255,235,130,0.35)"/>

      {/* Light catch on right face */}
      <path d="M116,76 Q122,59 118,41 Q113,27 106,17"
        stroke="rgba(110,58,18,0.14)" strokeWidth="5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

/* ── Magic Wand SVG — realistic smooth wooden wand ───────
   Warm reddish-brown tapered shaft (holly wood tone).
   Darker handle section with three clean gold rings and a
   rounded pommel cap. No lumps — like a polished wizard wand.
   Tip at lower-left (12,96) → points toward hat in center-bottom.
   Handle / pommel at upper-right (100,8).
─────────────────────────────────────────────────────────── */
function WandSVG() {
  return (
    <svg viewBox="0 0 115 105" width="105" height="95"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        {/* Shaft: reddish-brown at tip end, darkens toward handle */}
        <linearGradient id="wShaft" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#9B4520"/>
          <stop offset="55%"  stopColor="#6B2808"/>
          <stop offset="100%" stopColor="#2E1205"/>
        </linearGradient>
        {/* Gloss highlight running along the lit side */}
        <linearGradient id="wGloss" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="rgba(0,0,0,0)"/>
          <stop offset="35%"  stopColor="rgba(220,140,70,0.26)"/>
          <stop offset="65%"  stopColor="rgba(180,100,40,0.12)"/>
          <stop offset="100%" stopColor="rgba(0,0,0,0)"/>
        </linearGradient>
        {/* Handle cap: very dark brown */}
        <radialGradient id="wPommel" cx="40%" cy="36%" r="58%">
          <stop offset="0%"   stopColor="#3A1A08"/>
          <stop offset="100%" stopColor="#160804"/>
        </radialGradient>
      </defs>

      {/* ── Soft drop-shadow behind shaft ── */}
      <line x1="14" y1="98" x2="100" y2="12"
        stroke="rgba(0,0,0,0.28)" strokeWidth="9" strokeLinecap="round"/>

      {/* ── Main wand shaft ── */}
      <line x1="12" y1="96" x2="98" y2="10"
        stroke="url(#wShaft)" strokeWidth="6" strokeLinecap="round"/>

      {/* ── Gloss / highlight ── */}
      <line x1="12" y1="96" x2="98" y2="10"
        stroke="url(#wGloss)" strokeWidth="2.5" strokeLinecap="round"/>

      {/* ── Handle dark section overlay ── */}
      <line x1="76" y1="28" x2="98" y2="10"
        stroke="#1E0C04" strokeWidth="6.5" strokeLinecap="round" opacity="0.55"/>

      {/* ── Three clean rings on the handle ── */}
      {/* Ring 1 — closest to pommel */}
      <line x1="87" y1="17" x2="94" y2="13"
        stroke="#8B6A3A" strokeWidth="8" strokeLinecap="round" opacity="0.5"/>
      <line x1="87" y1="17" x2="94" y2="13"
        stroke="#D4A850" strokeWidth="2.2" strokeLinecap="round" opacity="0.75"/>

      {/* Ring 2 */}
      <line x1="81" y1="23" x2="88" y2="19"
        stroke="#7A5A2E" strokeWidth="7.5" strokeLinecap="round" opacity="0.45"/>
      <line x1="81" y1="23" x2="88" y2="19"
        stroke="#C09040" strokeWidth="1.8" strokeLinecap="round" opacity="0.65"/>

      {/* Ring 3 — transition from handle into shaft */}
      <line x1="75" y1="29" x2="82" y2="25"
        stroke="#6B4D20" strokeWidth="7" strokeLinecap="round" opacity="0.4"/>
      <line x1="75" y1="29" x2="82" y2="25"
        stroke="#B08030" strokeWidth="1.5" strokeLinecap="round" opacity="0.55"/>

      {/* ── Pommel cap — rounded end at top of handle ── */}
      <ellipse cx="100" cy="8.5" rx="6" ry="5.5"
        fill="url(#wPommel)"
        stroke="rgba(160,100,40,0.45)" strokeWidth="1.3"/>
      {/* Pommel highlight */}
      <ellipse cx="98.5" cy="7" rx="2.5" ry="2"
        fill="rgba(200,140,70,0.2)" transform="rotate(-42 98.5 7)"/>

      {/* ── Subtle wood-grain marks on shaft ── */}
      <path d="M28,80 Q42,66 55,52"
        stroke="rgba(100,48,18,0.2)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      <path d="M22,83 Q38,70 50,56"
        stroke="rgba(60,24,10,0.15)" strokeWidth="1" fill="none" strokeLinecap="round"/>

      {/* ── Spell tip (lower-left) ── */}
      <circle cx="12" cy="96" r="13" fill="#FBBF24" opacity="0.12">
        <animate attributeName="r"       values="13;20;13" dur="1s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.12;0.04;0.12" dur="1s" repeatCount="indefinite"/>
      </circle>
      <circle cx="12" cy="96" r="7" fill="#FCD34D" opacity="0.35">
        <animate attributeName="r"       values="7;13;7"   dur="1s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.35;0.08;0.35" dur="1s" repeatCount="indefinite"/>
      </circle>
      <polygon
        points="12,90 14,95 20,95 15.5,98.5 17.5,104 12,100.5 6.5,104 8.5,98.5 4,95 10,95"
        fill="#FBBF24">
        <animate attributeName="opacity" values="1;0.5;1" dur="0.8s" repeatCount="indefinite"/>
      </polygon>
      <circle cx="12" cy="96" r="2.5" fill="#fff" opacity="0.9"/>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════
   MagicalLoader — popup modal
   ══════════════════════════════════════════════════════════ */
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

  /* Spell sparks from wand tip → hat */
  const sparks = useMemo(() => {
    const colors = ['#FBBF24','#FCD34D','#F59E0B','#FBBF24','#FDE68A',
                    '#A78BFA','#C4B5FD','#FBBF24','#F472B6','#FCD34D'];
    return Array.from({ length: 10 }, (_, i) => ({
      id:    i,
      size:  Math.random() * 5 + 4,
      color: colors[i],
      fx:    -60 - Math.random() * 60,
      fy:    80  + Math.random() * 60,
      delay: (i * 0.22).toFixed(2),
      ox:    (Math.random() - 0.5) * 16,
      oy:    (Math.random() - 0.5) * 12,
    }));
  }, []);

  /* Stars bursting from hat when spell hits */
  const hatStars = useMemo(() => {
    const glyphs = ['✦','✧','⭐','★','✦','✧','⭐','✦','✧','★'];
    const colors = ['#FBBF24','#A78BFA','#F472B6','#60A5FA','#FCD34D',
                    '#C4B5FD','#FBBF24','#34D399','#FBBF24','#A78BFA'];
    return Array.from({ length: 10 }, (_, i) => {
      const angle = (i / 10) * 2 * Math.PI;
      const r     = 40 + Math.random() * 40;
      return {
        id:    i,
        glyph: glyphs[i],
        color: colors[i],
        sx:    Math.cos(angle) * r,
        sy:    -(Math.sin(Math.abs(angle)) * r + 20),
        sr:    `${Math.random() > 0.5 ? '' : '-'}${(Math.random() * 360 + 180).toFixed(0)}deg`,
        fs:    `${Math.random() * 8 + 10}px`,
        del:   (i * 0.1).toFixed(2),
      };
    });
  }, []);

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

        {/* Animation stage */}
        <div className="ml-stage" aria-hidden="true">

          <div className="ml-stage-glow"/>
          <div className="ml-hat-shadow"/>

          {/* Stars burst from hat */}
          <div className="ml-star-field">
            {hatStars.map(s => (
              <span key={s.id} className="ml-burst-star"
                style={{
                  color:  s.color,
                  '--fs': s.fs,
                  '--sx': `${s.sx}px`,
                  '--sy': `${s.sy}px`,
                  '--sr': s.sr,
                  '--sd': `${s.del}s`,
                }}>
                {s.glyph}
              </span>
            ))}
          </div>

          {/* Sorting hat */}
          <div className="ml-hat-wrap">
            <WitchHatSVG/>
          </div>

          {/* Wand — enters from left, rotates 360° to cast spell */}
          <div className="ml-wand-wrap">
            <WandSVG/>
            <div className="ml-wand-tip-glow"/>
          </div>

          {/* Sparks from wand tip → hat */}
          <div className="ml-sparks">
            {sparks.map(p => (
              <div key={p.id} className="ml-spark"
                style={{
                  left:       `${p.ox}px`,
                  top:        `${p.oy}px`,
                  width:      `${p.size}px`,
                  height:     `${p.size}px`,
                  background: `radial-gradient(circle, ${p.color}, ${p.color}88)`,
                  boxShadow:  `0 0 ${p.size * 2}px ${p.color}`,
                  '--fx':     `${p.fx}px`,
                  '--fy':     `${p.fy}px`,
                  '--spd':    `${p.delay}s`,
                }}/>
            ))}
          </div>
        </div>

        {/* Footer */}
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
