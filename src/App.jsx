import { useState, useEffect } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Why } from './components/Why';
import { Products } from './components/Products';
import { Steps } from './components/Steps';
import { Social } from './components/Social';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div id="app">
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <Why />
      <Products />
      <Steps />
      <Social />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
