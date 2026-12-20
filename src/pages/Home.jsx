import { useState, useCallback } from 'react';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Benefits from '../components/Benefits.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import CallToAction from '../components/CallToAction.jsx';
import Footer from '../components/Footer.jsx';
import PlaceholderNotice from '../components/PlaceholderNotice.jsx';

export default function Home() {
  const [notice, setNotice] = useState(null);

  const handleAction = useCallback((title, message) => {
    setNotice({ title, message });
  }, []);

  const handleCloseNotice = useCallback(() => {
    setNotice(null);
  }, []);

  return (
    <div className="page-shell">
      <Navbar onAction={handleAction} />
      <main>
        <Hero onAction={handleAction} />
        <Benefits />
        <HowItWorks />
        <CallToAction onAction={handleAction} />
      </main>
      <Footer onAction={handleAction} />
      <PlaceholderNotice notice={notice} onClose={handleCloseNotice} />
    </div>
  );
}
