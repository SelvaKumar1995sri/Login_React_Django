import React, { useState, useMemo } from 'react';

const PART_COLORS = ['#C4B5FD','#F472B6','#FBBF24','#60A5FA','#A78BFA','#34D399'];

export default function Register({ navigate }) {
  const [username, setUsername] = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');
  const [success,  setSuccess]  = useState('');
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
    if (!username.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRx.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setBusy(true);
    setError('');
    setSuccess('');

    try {
      const res  = await fetch('http://127.0.0.1:8000/api/accounts/signup/', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ username: username.trim(), email: email.trim(), password }),
      });
      const data = await res.json();

      if (res.ok || res.status === 201) {
        setSuccess('Scroll of enrollment accepted! Redirecting to the gate…');
        /* 5-second magical loader → then navigate to login */
        navigate('login', 5000);
        return;
      }

      /* Parse DRF error shapes */
      const msgs = [];
      if (data.username) msgs.push(Array.isArray(data.username) ? data.username[0] : data.username);
      if (data.email)    msgs.push(Array.isArray(data.email)    ? data.email[0]    : data.email);
      if (data.password) msgs.push(Array.isArray(data.password) ? data.password[0] : data.password);
      if (data.detail)   msgs.push(data.detail);
      if (data.non_field_errors) msgs.push(Array.isArray(data.non_field_errors) ? data.non_field_errors[0] : data.non_field_errors);
      setError(msgs.length ? msgs.join(' ') : 'Registration failed. Please try again.');
    } catch {
      setError('Cannot connect to server. Please try again.');
    }

    setBusy(false);
  };

  return (
    <div className="auth-page" style={{
      background:'radial-gradient(ellipse at 75% 25%, #1a0a3a 0%, #080420 50%, #020208 100%)',
    }}>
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
        <div style={{ position:'absolute', top:'5%', right:'5%', width:380, height:280, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 70%)',
          filter:'blur(75px)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:'10%', left:'5%', width:260, height:320, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)',
          filter:'blur(80px)', pointerEvents:'none' }}/>
      </div>

      <div className="auth-card" style={{
        borderColor:'rgba(196,181,253,0.28)',
        boxShadow:'0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(139,92,246,0.14)',
      }}>
        <div className="auth-logo-wrap">
          <span className="auth-logo-icon">⚗️</span>
        </div>

        <h1 className="auth-title">Join the Order</h1>
        <p className="auth-subtitle">Inscribe your name in the Book of Wizards</p>

        <div className="auth-divider">
          <div className="auth-divider-line"/>
          <span className="auth-divider-rune">ᛞ ᚨ ᛏ ᚨ ᛒ ᚨ ᛋ ᛖ</span>
          <div className="auth-divider-line"/>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label className="auth-label" htmlFor="r-user">Wizard Name</label>
            <div className="auth-input-wrap">
              <span className="auth-input-icon" aria-hidden="true">✧</span>
              <input id="r-user" type="text" className="auth-input"
                placeholder="Choose your username"
                value={username} onChange={e => setUsername(e.target.value)}
                autoComplete="username" disabled={busy}/>
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="r-email">Scroll Address</label>
            <div className="auth-input-wrap">
              <span className="auth-input-icon" aria-hidden="true">📜</span>
              <input id="r-email" type="email" className="auth-input"
                placeholder="Enter your email"
                value={email} onChange={e => setEmail(e.target.value)}
                autoComplete="email" disabled={busy}/>
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="r-pass">Binding Spell</label>
            <div className="auth-input-wrap">
              <span className="auth-input-icon" aria-hidden="true">🔑</span>
              <input id="r-pass" type={showPw ? 'text' : 'password'} className="auth-input"
                placeholder="Create your password"
                value={password} onChange={e => setPassword(e.target.value)}
                autoComplete="new-password" disabled={busy}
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

          {error   && <div className="auth-error"   role="alert"><span aria-hidden="true">⚠</span> {error}</div>}
          {success && <div className="auth-success" role="status"><span aria-hidden="true">✦</span> {success}</div>}

          <button type="submit" className="auth-btn"
            style={{ background:'linear-gradient(135deg, #6D28D9 0%, #4C1D95 100%)' }}
            disabled={busy}>
            <span className="auth-btn-shimmer"/>
            <span className="auth-btn-inner">
              {busy
                ? <><span style={{ animation:'logoBreathe 0.8s ease-in-out infinite', display:'inline-block' }}>🌀</span> Inscribing…</>
                : <>⚗️ Inscribe My Name</>}
            </span>
          </button>
        </form>

        <div className="auth-footer">
          <span>Already a wizard?</span>
          <button type="button" className="auth-link-btn"
            onClick={() => navigate('login', 0)} disabled={busy}>
            Enter the Gate
          </button>
        </div>

        <div className="auth-runes-footer" aria-hidden="true">ᛉ ᛊ ᛏ ᛒ ᛖ ᛗ ᛚ ᛟ</div>
      </div>
    </div>
  );
}
