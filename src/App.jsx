import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GlassNav from './components/GlassNav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';
import MyEducation from './components/MyEducation';
import About, { Skills } from './components/About';
import GoToTop from './components/GoToTop';
import ComingSoon from './components/ComingSoon';
import './App.css';

const HomePage = () => (
  <div className="flat-page">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <GlassNav />
    <main className="flat-main" id="main-content" tabIndex={-1}>
      <Hero />
      <Skills />
      <About />
      <Projects />
      <MyEducation />
      <Contact />
    </main>
    <GoToTop />
  </div>
);

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/ComingSoon" element={<ComingSoon />} />
    </Routes>
  </BrowserRouter>
);

export default App;
