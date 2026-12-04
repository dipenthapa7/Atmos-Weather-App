import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import usePreference from './hooks/usePreference.js';
export default function App(){
  const [theme,setTheme]=usePreference('atmos-theme','dark',['dark','light']);
  const [unit,setUnit]=usePreference('atmos-unit','C',['C','F']);
  return <div className="app" data-theme={theme}><a className="skip" href="#main">Skip to content</a><Navbar theme={theme} setTheme={setTheme}/><main id="main"><Routes><Route path="/" element={<Home unit={unit} setUnit={setUnit}/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<><h1>Page not found</h1><Link to="/">Return to dashboard</Link></>}/></Routes><footer>Weather data by <a href="https://open-meteo.com/">Open-Meteo</a> · Academic React project</footer></main></div>;
}
