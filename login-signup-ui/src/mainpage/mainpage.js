import React, { useState, useMemo } from 'react';
import MagicalLoader from '../components/MagicalLoader';

/* ── Sub-page: Dashboard ───────────────────────────────── */
function Dashboard({ goTo }) {
  const stats = [
    { icon:'🐠', label:'Species Catalogued', value:'2,847',  color:'#60A5FA' },
    { icon:'🌊', label:'Aquatic Zones',       value:'184',    color:'#34D399' },
    { icon:'🔬', label:'Active Research',     value:'39',     color:'#FBBF24' },
    { icon:'♻️', label:'Conservation Plans',  value:'12',     color:'#A78BFA' },
  ];
  const pages = [
    { id:'aquarium',     icon:'🐡', title:'Aquarium Gallery',    desc:'Explore our living collection of marine wonders.', color:'#3B82F6' },
    { id:'conservation', icon:'🌿', title:'Conservation Realm',  desc:'Initiatives protecting the ocean\'s future.',       color:'#10B981' },
    { id:'species',      icon:'🐋', title:'Species Archive',     desc:'Detailed records of aquatic life worldwide.',       color:'#8B5CF6' },
    { id:'settings',     icon:'⚙️', title:'Arcane Settings',     desc:'Configure your realm preferences.',                color:'#F59E0B' },
  ];

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">✦ Grand Observatory</h2>
        <p className="page-desc">Overview of the Aquatic Mystical Realm</p>
      </div>

      {/* Stats grid */}
      <div className="sec-header">
        <span className="sec-header-text">Realm Statistics</span>
        <div className="sec-header-line"/>
      </div>
      <div className="card-grid" style={{ marginBottom:32 }}>
        {stats.map((s, i) => (
          <div key={i} className="m-card" style={{ textAlign:'center' }}>
            <span className="card-icon">{s.icon}</span>
            <div className="card-label">{s.label}</div>
            <div className="card-value" style={{ color:s.color, textShadow:`0 0 18px ${s.color}` }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Navigation portals */}
      <div className="sec-header">
        <span className="sec-header-text">Mystical Portals</span>
        <div className="sec-header-line"/>
      </div>
      <div className="card-grid">
        {pages.map((p) => (
          <div key={p.id} className="m-card" style={{ cursor:'pointer' }} onClick={() => goTo(p.id)}>
            <span className="card-icon">{p.icon}</span>
            <div style={{ fontFamily:'var(--font-heading)', fontSize:14, color:'var(--text-primary)', marginBottom:8, letterSpacing:1 }}>
              {p.title}
            </div>
            <div className="card-body">{p.desc}</div>
            <div style={{ marginTop:16 }}>
              <button className="m-btn" style={{ padding:'8px 18px', fontSize:10.5,
                background:`linear-gradient(135deg, ${p.color}cc, ${p.color}88)`,
                borderColor:`${p.color}44`, boxShadow:`0 4px 18px ${p.color}44` }}>
                Enter Portal →
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Sub-page: Aquarium ────────────────────────────────── */
function AquariumPage({ goHome }) {
  const creatures = [
    { icon:'🐠', name:'Clownfish',          zone:'Coral Reef',    rarity:'Common'    },
    { icon:'🦈', name:'Great White Shark',  zone:'Open Ocean',    rarity:'Rare'      },
    { icon:'🐙', name:'Giant Octopus',      zone:'Deep Sea',      rarity:'Uncommon'  },
    { icon:'🐠', name:'Blue Tang',          zone:'Coral Reef',    rarity:'Common'    },
    { icon:'🐋', name:'Blue Whale',         zone:'Open Ocean',    rarity:'Rare'      },
    { icon:'🦑', name:'Colossal Squid',     zone:'Abyss',         rarity:'Legendary' },
    { icon:'🐡', name:'Pufferfish',         zone:'Coastal',       rarity:'Common'    },
    { icon:'🦭', name:'Harbour Seal',       zone:'Arctic Waters', rarity:'Uncommon'  },
  ];
  const rarityColor = { Common:'#9CA3AF', Uncommon:'#34D399', Rare:'#60A5FA', Legendary:'#FBBF24' };

  return (
    <>
      <button className="home-back-btn" onClick={goHome}>← Return to Observatory</button>
      <div className="page-header">
        <h2 className="page-title">🐡 Aquarium Gallery</h2>
        <p className="page-desc">Living collection of marine wonders from every corner of the deep</p>
      </div>
      <div className="card-grid">
        {creatures.map((c, i) => (
          <div key={i} className="m-card">
            <span style={{ fontSize:36, display:'block', marginBottom:10 }}>{c.icon}</span>
            <div style={{ fontFamily:'var(--font-heading)', fontSize:13, color:'var(--text-primary)', marginBottom:6, letterSpacing:1 }}>
              {c.name}
            </div>
            <div style={{ fontSize:12.5, color:'var(--text-secondary)', marginBottom:4 }}>Zone: {c.zone}</div>
            <div style={{ fontSize:12, fontFamily:'var(--font-heading)', color:rarityColor[c.rarity] || '#9CA3AF', letterSpacing:1 }}>
              ✦ {c.rarity}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Sub-page: Conservation ────────────────────────────── */
function ConservationPage({ goHome }) {
  const plans = [
    { icon:'🪸', title:'Coral Restoration',   pct:72, color:'#F472B6', desc:'Re-seeding bleached reef systems across tropical zones.' },
    { icon:'🐢', title:'Sea Turtle Sanctuary', pct:85, color:'#34D399', desc:'Nesting protection programs on 34 monitored beaches.' },
    { icon:'🌊', title:'Ocean De-Pollution',   pct:48, color:'#60A5FA', desc:'Micro-plastic filtration initiatives in coastal waters.' },
    { icon:'🐬', title:'Dolphin Safe Zones',   pct:91, color:'#A78BFA', desc:'Designated migration corridors free from net fishing.' },
  ];

  return (
    <>
      <button className="home-back-btn" onClick={goHome}>← Return to Observatory</button>
      <div className="page-header">
        <h2 className="page-title">🌿 Conservation Realm</h2>
        <p className="page-desc">Guardians of the ocean's balance and future</p>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
        {plans.map((p, i) => (
          <div key={i} className="m-card" style={{ display:'flex', alignItems:'center', gap:22 }}>
            <span style={{ fontSize:38, flexShrink:0 }}>{p.icon}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:'var(--font-heading)', fontSize:14, color:'var(--text-primary)', marginBottom:6, letterSpacing:1 }}>{p.title}</div>
              <div style={{ fontSize:13.5, color:'var(--text-secondary)', marginBottom:12 }}>{p.desc}</div>
              <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                <div style={{ flex:1, height:6, background:'rgba(255,255,255,0.07)', borderRadius:3, overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${p.pct}%`, background:`linear-gradient(90deg, ${p.color}88, ${p.color})`, borderRadius:3, boxShadow:`0 0 8px ${p.color}88` }}/>
                </div>
                <span style={{ fontFamily:'var(--font-heading)', fontSize:11, color:p.color, letterSpacing:1, flexShrink:0 }}>{p.pct}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Sub-page: Species ─────────────────────────────────── */
function SpeciesPage({ goHome }) {
  const taxa = [
    { group:'Fish',        count:1842, icon:'🐟', color:'#3B82F6'  },
    { group:'Mammals',     count:128,  icon:'🐬', color:'#A78BFA'  },
    { group:'Crustaceans', count:344,  icon:'🦀', color:'#F472B6'  },
    { group:'Cephalopods', count:97,   icon:'🐙', color:'#8B5CF6'  },
    { group:'Reptiles',    count:58,   icon:'🐊', color:'#34D399'  },
    { group:'Echinoderms', count:378,  icon:'⭐', color:'#FBBF24'  },
  ];

  return (
    <>
      <button className="home-back-btn" onClick={goHome}>← Return to Observatory</button>
      <div className="page-header">
        <h2 className="page-title">🐋 Species Archive</h2>
        <p className="page-desc">Catalogued life of the aquatic realm, from surface to abyss</p>
      </div>
      <div className="card-grid">
        {taxa.map((t, i) => (
          <div key={i} className="m-card" style={{ textAlign:'center' }}>
            <span style={{ fontSize:38, display:'block', marginBottom:12 }}>{t.icon}</span>
            <div className="card-label">{t.group}</div>
            <div className="card-value" style={{ color:t.color, textShadow:`0 0 16px ${t.color}` }}>
              {t.count.toLocaleString()}
            </div>
            <div style={{ fontSize:11.5, color:'var(--text-secondary)', marginTop:4 }}>species recorded</div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Sub-page: Settings ────────────────────────────────── */
function SettingsPage({ goHome, user }) {
  return (
    <>
      <button className="home-back-btn" onClick={goHome}>← Return to Observatory</button>
      <div className="page-header">
        <h2 className="page-title">⚙️ Arcane Settings</h2>
        <p className="page-desc">Configure your mystical experience</p>
      </div>
      <div style={{ maxWidth:560 }}>
        <div className="m-card" style={{ marginBottom:20 }}>
          <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:20 }}>
            <div style={{ width:56, height:56, borderRadius:'50%', background:'linear-gradient(135deg, #7C3AED, #4C1D95)',
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:24, border:'2px solid rgba(167,139,250,0.4)' }}>
              🧙
            </div>
            <div>
              <div style={{ fontFamily:'var(--font-heading)', fontSize:14, color:'var(--text-primary)', letterSpacing:1 }}>
                {user?.username || 'Wizard'}
              </div>
              <div style={{ fontSize:13, color:'var(--text-secondary)', marginTop:2 }}>
                {user?.email || 'wizard@realm.magic'}
              </div>
              <div style={{ fontSize:11.5, fontFamily:'var(--font-heading)', color:'#A78BFA', letterSpacing:1, marginTop:4 }}>
                ✦ {user?.role || 'Admin'} of the Order
              </div>
            </div>
          </div>

          {[
            { label:'Mystical Notifications', sub:'Receive enchanted alerts', on:true  },
            { label:'Dark Realm Mode',        sub:'Always enabled by decree', on:true  },
            { label:'Particle Effects',       sub:'Floating magical sparks',  on:true  },
            { label:'Sound of the Deep',      sub:'Ambient ocean sounds',     on:false },
          ].map((row, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
              padding:'14px 0', borderBottom:i < 3 ? '1px solid rgba(139,92,246,0.12)' : 'none' }}>
              <div>
                <div style={{ fontSize:14, color:'var(--text-primary)' }}>{row.label}</div>
                <div style={{ fontSize:12.5, color:'var(--text-secondary)', marginTop:2 }}>{row.sub}</div>
              </div>
              <div style={{ width:40, height:22, borderRadius:11,
                background:row.on ? 'linear-gradient(90deg, #7C3AED, #A78BFA)' : 'rgba(255,255,255,0.08)',
                border:'1px solid rgba(139,92,246,0.35)',
                boxShadow:row.on ? '0 0 10px rgba(124,58,237,0.5)' : 'none',
                transition:'all 0.3s', cursor:'pointer', position:'relative', flexShrink:0 }}>
                <div style={{ width:16, height:16, borderRadius:'50%', background:'#fff',
                  position:'absolute', top:2, left:row.on ? 21 : 2, transition:'left 0.3s' }}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   MainPage — exported component
   Props:
     onLogout  — called when user clicks logout
     user      — { username, email, role, … }
     navigate  — top-level navigate(target, duration, data)
   ═══════════════════════════════════════════════════════════ */
export default function MainPage({ onLogout, user, navigate: topNavigate }) {
  const [subpage, setSubpage]   = useState('dashboard');
  const [loader,  setLoader]    = useState(null);   // { target, duration }

  /* Internal navigation with 5-second load; back-to-dashboard with 3-second load */
  const goTo = (target) => {
    setLoader({ target, duration: 5000 });
  };

  const goHome = () => {
    setLoader({ target: 'dashboard', duration: 3000 });
  };

  const handleLoaderDone = () => {
    if (loader) {
      setSubpage(loader.target);
      setLoader(null);
    }
  };

  const tabs = [
    { id:'dashboard',     label:'Observatory' },
    { id:'aquarium',      label:'Aquarium'    },
    { id:'conservation',  label:'Conservation'},
    { id:'species',       label:'Species'     },
    { id:'settings',      label:'Settings'    },
  ];

  /* Background particles for home page */
  const bgParticles = useMemo(() => Array.from({ length: 18 }, (_, i) => ({
    id:    i,
    x:     Math.random() * 100,
    y:     Math.random() * 100,
    size:  Math.random() * 3 + 1,
    color: ['#A78BFA','#60A5FA','#34D399','#FBBF24'][i % 4],
    dur:   (Math.random() * 8 + 5).toFixed(2),
    del:   (Math.random() * 10).toFixed(2),
  })), []);

  return (
    <div className="home-root" style={{ position:'relative' }}>
      {/* Internal loader overlay */}
      {loader && (
        <MagicalLoader duration={loader.duration} onComplete={handleLoaderDone}/>
      )}

      {/* Background particles */}
      <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:0 }} aria-hidden="true">
        {bgParticles.map(p => (
          <div key={p.id}
            style={{
              position:'absolute',
              left:`${p.x}%`, top:`${p.y}%`,
              width:`${p.size}px`, height:`${p.size}px`,
              borderRadius:'50%',
              background:`radial-gradient(circle, ${p.color}, transparent 70%)`,
              boxShadow:`0 0 ${p.size*3}px ${p.color}`,
              animation:`authFloatUp ${p.dur}s ease-out ${p.del}s infinite`,
            }}/>
        ))}
      </div>

      {/* Navigation bar */}
      <nav className="home-nav" style={{ position:'relative', zIndex:10 }}>
        <div className="home-brand">
          <span className="home-brand-icon">🔮</span>
          Mystical Realm
        </div>

        {/* Tab navigation — navigate with loading */}
        <div className="home-tabs">
          {tabs.map(tab => (
            <button key={tab.id}
              className={`home-tab${subpage === tab.id ? ' active' : ''}`}
              onClick={() => {
                if (subpage !== tab.id) {
                  if (tab.id === 'dashboard') goHome();
                  else goTo(tab.id);
                }
              }}>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="home-nav-right">
          {user && (
            <div className="home-user-chip">
              <div className="home-avatar">🧙</div>
              {user.username || 'Wizard'}
            </div>
          )}
          <button className="home-logout-btn" onClick={onLogout}>
            Depart Realm
          </button>
        </div>
      </nav>

      {/* Page content */}
      <main className="home-body" style={{ position:'relative', zIndex:5 }}>
        {subpage === 'dashboard'    && <Dashboard     goTo={goTo} />}
        {subpage === 'aquarium'     && <AquariumPage  goHome={goHome} />}
        {subpage === 'conservation' && <ConservationPage goHome={goHome} />}
        {subpage === 'species'      && <SpeciesPage   goHome={goHome} />}
        {subpage === 'settings'     && <SettingsPage  goHome={goHome} user={user} />}
      </main>
    </div>
  );
}
