import React, { useEffect, useState } from 'react';
import Particles from './components/Particles';
import './App.css';
import { Sun, Moon } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
    document.body.classList.toggle('light', !darkMode);
  }, [darkMode]);

  return (
    <div
      className={`relative w-full h-screen transition-colors duration-500 ${
        darkMode ? 'text-white' : 'text-black'
      }`}
    >
      <Particles
        className="absolute inset-0"
        moveParticlesOnHover={true}
        particleColors={
          darkMode
            ? ['#ffffff', '#b7cfff', '#80e0ff']
            : ['#1a1a1a', '#7dafff', '#cceeff']
        }
        alphaParticles={!darkMode}
      />

      <div className="relative z-10 flex flex-col items-center justify-center h-full gap-6">
        <h1 className="text-4xl font-bold drop-shadow-lg">
          {darkMode ? '🌙 Modo Negro' : '🌞 Modo blanco'}
        </h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl 
            ${darkMode ? 'bg-white/20 text-white' : 'bg-black/20 text-black'} 
            backdrop-blur-md hover:scale-105 transition-transform`}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          Cambiar a {darkMode ? 'Claro' : 'Oscuro'}
        </button>
      </div>
    </div>
  );
}
