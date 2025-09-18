import React from 'react';
import Header from './Components/Header/Header';
import Hero from './Components/Hero/Hero';
import About from './Components/About/About';
import SkillBar from './Components/SkillBar/SkillBar';
import { Portfolio } from './Components/Portfolio/Portfolio';
import Contact from './Components/Contact/Contact';

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <About/>
      <SkillBar/>
      <Portfolio/>
      <Contact/>
    </>
  );
};

export default App;