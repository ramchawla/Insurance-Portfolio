import { useState } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Why } from './components/Why';
import { Products } from './components/Products';
import { Steps } from './components/Steps';
import { Social } from './components/Social';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <Why />
      <Products />
      <Steps />
      <Social />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
