import { motion } from 'framer-motion';

const BioSection = ({ audioCtx, isStarted }) => {
  const playNote = (freq) => {
    // Si l'utilisateur n'a pas cliqué sur le bouton, on ne joue rien
    if (!audioCtx || !isStarted) return; 
    
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'triangle'; 
    oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 2);
  };

  const paragraphs = [
    { text: "L'informatique était ma première passion...", freq: 261.63 },
    { text: "Mais la musique est née dans l'obscurité de mes moments sombres.", freq: 329.63 },
    { text: "Elle n'est pas un choix, elle est ma seule raison de respirer.", freq: 392.00 },
    { text: "Chaque ligne de code est une pierre pour bâtir mon rêve musical.", freq: 523.25 },
    { text: "Je suis un survivant. Et je reste au Niveau au Top.", freq: 659.25 }
  ];

  return (
    <section className="bio-container">
      {paragraphs.map((item, index) => (
        <motion.p
          key={index}
          className="bio-text"
          initial={{ opacity: 0.1, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.8 }}
          onViewportEnter={() => playNote(item.freq)} // Joue la note au scroll
          transition={{ duration: 0.8 }}
        >
          {item.text}
        </motion.p>
      ))}
    </section>
  );
};

export default BioSection;