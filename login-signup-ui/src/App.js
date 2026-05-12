import React, { useState, useRef } from 'react';
import MagicalLoader from './components/MagicalLoader';
import Login         from './components/Login';
import Register      from './components/Register';
import MainPage      from './mainpage/mainpage';

/*
  Navigation timing rules:
    Register → Login :  5 seconds
    Login    → Home  : 10 seconds
    Home subpage nav :  5 seconds (handled inside MainPage)
    Subpage  → Home  :  3 seconds (handled inside MainPage)
    Logout           :  0 seconds (instant)
*/

export default function App() {
  const [page,     setPage]     = useState('login');   // 'login' | 'register' | 'home'
  const [loader,   setLoader]   = useState(null);      // { duration } | null
  const [userData, setUserData] = useState(null);

  const pendingRef = useRef(null);   // holds { page, userData } to apply after loader

  /* Called by child pages to trigger a loading transition */
  const navigate = (targetPage, duration, data = null) => {
    if (duration <= 0) {
      if (data) setUserData(data);
      setPage(targetPage);
      return;
    }
    pendingRef.current = { targetPage, data };
    setLoader({ duration });
  };

  const handleLoaderDone = () => {
    const pending = pendingRef.current;
    if (pending) {
      if (pending.data) setUserData(pending.data);
      setPage(pending.targetPage);
      pendingRef.current = null;
    }
    setLoader(null);
  };

  return (
    <div style={{ height:'100%' }}>
      {/* Global magical loader — full-screen overlay */}
      {loader && (
        <MagicalLoader
          duration={loader.duration}
          onComplete={handleLoaderDone}
        />
      )}

      {/* Pages rendered beneath loader */}
      {page === 'login'    && <Login    navigate={navigate} />}
      {page === 'register' && <Register navigate={navigate} />}
      {page === 'home'     && (
        <MainPage
          user={userData}
          navigate={navigate}
          onLogout={() => navigate('login', 0)}
        />
      )}
    </div>
  );
}
