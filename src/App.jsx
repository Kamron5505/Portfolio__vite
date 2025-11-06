import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import "./i18n";
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import SkillBar from './components/SkillBar/SkillBar';
import { Portfolio } from './components/Portfolio/Portfolio';
import Contact from './components/Contact/Contact';

const App = () => {
  return (
    <LanguageProvider>
      <Header />
      <Hero />
      <About />
      <SkillBar />
      <Portfolio />
      <Contact />
    </LanguageProvider>
  );
};

export default App;
