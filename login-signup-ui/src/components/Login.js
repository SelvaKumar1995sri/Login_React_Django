import React, { useState, useMemo } from 'react';

const PART_COLORS = ['#A78BFA','#FBBF24','#60A5FA','#34D399','#F472B6','#C4B5FD'];

export default function Login({ navigate }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');
  const [busy,     setBusy]     = useState(false);
  const [showPw,   setShowPw]   = useState(false);

  const stars = useMemo(() => Array.from({ length: 90 }, (_, i) => ({
    id:   i,
    x:    Math.random() * 100,
    y:    Math.random() * 100,
    size: Math.random() * 2 + 0.8,
    dur:  (Math.random() * 3 + 1.5).toFixed(2),
    del:  (Math.random() * 6).toFixed(2),
  })), []);

  const parts = useMemo(() => Array.from({ length: 22 }, (_, i) => ({
    id:    i,
    x:     Math.random() * 100,
    y:     Math.random() * 80 + 10,
    size:  Math.random() * 5 + 3,
    color: PART_COLORS[i % PART_COLORS.length],
    dur:   (Math.random() * 5 + 4).toFixed(2),
    del:   (Math.random() * 8).toFixed(2),
  })), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setBusy(true);
    setError('');

    try {
      const res  = await fetch('http://127.0.0.1:8000/api/accounts/login/', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();

      if (res.ok) {
        const userData = data.user || data;
        navigate('home', 10000, userData);
        return;
      }

      const errRaw  = data.non_field_errors || data.password || data.username || data.detail;
      const errText = Array.isArray(errRaw) ? errRaw[0]
        : (typeof errRaw === 'string' ? errRaw : 'Login failed. Please try again.');
      setError(errText);
    } catch {
      setError('Cannot connect to server. Please try again.');
    }

    setBusy(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" aria-hidden="true">
        {stars.map(s => (
          <div key={s.id} className="auth-star"
            style={{ left:`${s.x}%`, top:`${s.y}%`, width:`${s.size}px`, height:`${s.size}px`, '--dur':`${s.dur}s`, '--delay':`${s.del}s` }}/>
        ))}
        {parts.map(p => (
          <div key={p.id} className="auth-particle"
            style={{
              left:`${p.x}%`, bottom:`${p.y}%`,
              width:`${p.size}px`, height:`${p.size}px`,
              background:`radial-gradient(circle, ${p.color}, transparent 70%)`,
              boxShadow:`0 0 ${p.size*2}px ${p.color}`,
              '--dur':`${p.dur}s`, '--delay':`${p.del}s`,
            }}/>
        ))}
        <div style={{ position:'absolute', top:'10%', left:'5%', width:340, height:260, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(109,40,217,0.13) 0%, transparent 70%)',
          filter:'blur(70px)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:'8%', right:'8%', width:300, height:300, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(59,130,246,0.09) 0%, transparent 70%)',
          filter:'blur(80px)', pointerEvents:'none' }}/>
      </div>

      <div className="auth-card">
        <div className="auth-logo-wrap">
          <span className="auth-logo-icon">🔮</span>
        </div>

        <h1 className="auth-title">Mystical Realm</h1>
        <p className="auth-subtitle">Enter your credentials to pass through the gate</p>

        <div className="auth-divider">
          <div className="auth-divider-line"/>
          <span className="auth-divider-rune">ᚱ ᛖ ᚨ ᛚ ᛗ</span>
          <div className="auth-divider-line"/>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label className="auth-label" htmlFor="l-user">Wizard Name</label>
            <div className="auth-input-wrap">
              <span className="auth-input-icon" aria-hidden="true">✧</span>
              <input id="l-user" type="text" className="auth-input"
                placeholder="Enter your username"
                value={username} onChange={e => setUsername(e.target.value)}
                autoComplete="username" disabled={busy}/>
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="l-pass">Secret Spell</label>
            <div className="auth-input-wrap">
              <span className="auth-input-icon" aria-hidden="true">🔑</span>
              <input id="l-pass" type={showPw ? 'text' : 'password'} className="auth-input"
                placeholder="Enter your password"
                value={password} onChange={e => setPassword(e.target.value)}
                autoComplete="current-password" disabled={busy}
                style={{ paddingRight:44 }}/>
              <button type="button"
                onClick={() => setShowPw(v => !v)}
                style={{ position:'absolute', right:12, background:'none', border:'none',
                  color:'rgba(167,139,250,0.6)', cursor:'pointer', fontSize:14, padding:4 }}
                aria-label={showPw ? 'Hide password' : 'Show password'}>
                {showPw ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              <span aria-hidden="true">⚠</span> {error}
            </div>
          )}

          <button type="submit" className="auth-btn" disabled={busy}>
            <span className="auth-btn-shimmer"/>
            <span className="auth-btn-inner">
              {busy
                ? <><span style={{ animation:'logoBreathe 0.8s ease-in-out infinite', display:'inline-block' }}>🌀</span> Summoning…</>
                : <>✦ Enter the Realm</>}
            </span>
          </button>
        </form>

        <div className="auth-footer">
          <span>New to the realm?</span>
          <button type="button" className="auth-link-btn"
            onClick={() => navigate('register', 0)} disabled={busy}>
            Join the Order
          </button>
        </div>

        <div className="auth-runes-footer" aria-hidden="true">ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ</div>
      </div>
    </div>
  );
}
