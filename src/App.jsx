import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import BioSection from './components/BioSection';
import './App.css';
import Videosection from './components/VideoSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isAudioStarted, setIsAudioStarted] = useState(false);
  const audioCtxRef = useRef(null);

  // Fonction pour démarrer l'ambiance de fond
  const startExperience = () => {
    if (isAudioStarted) return;

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    audioCtxRef.current = ctx;

    // Créer une nappe sonore douce (ambiance)
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(110, ctx.currentTime); 
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.02, ctx.currentTime + 2); 

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.start();

    setIsAudioStarted(true);
  };

  return (
    <main className="app-wrapper">
      {/* 1. Le Header */}
      <Header onStart={startExperience} isStarted={isAudioStarted} />
      
      {/* 2. La Section Hero */}
      <section className="hero">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="main-title">
            <span className="firstname">HOUETO</span>
            <br />
            <span className="lastname">René Fabrice</span>
          </h1>
        </motion.div>

        <motion.p 
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Web Designer & Artiste : Transformer les épreuves en mélodies et en lignes de code.
        </motion.p>

        {!isAudioStarted && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="audio-hint"
          >
            Clique sur "Niveau au Top" pour activer l'immersion
          </motion.p>
        )}

        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          ↓ Scrolle pour découvrir l'histoire
        </motion.div>
      </section>

      {/* 3. La Section Bio (L'élément que tu avais oublié de placer !) */}
      <BioSection audioCtx={audioCtxRef.current} isStarted={isAudioStarted} />

      <Videosection/>
      <Contact />
      <Footer />
    </main>
  );
}



export default App;