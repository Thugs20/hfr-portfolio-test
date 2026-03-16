import { motion } from 'framer-motion';
import { Music, Code } from 'lucide-react';

const Header = ({ onStart, isStarted }) => {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={headerStyle}
    >
      <div style={logoStyle}>HFR</div>
      
      <nav style={navStyle}>
        <div className="nav-item"><Code size={18} /> <span>Dev</span></div>
        <div className="nav-item"><Music size={18} /> <span>Music</span></div>
      </nav>

      <motion.button 
        onClick={onStart} // Connecté à la fonction de démarrage
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          ...btnStyle,
          backgroundColor: isStarted ? '#22c55e' : '#4facfe' // Change de couleur si activé
        }}
      >
        {isStarted ? "Immersion Active" : "Niveau au Top"}
      </motion.button>
    </motion.header>
  );
};

// Styles en objets (Ta structure conservée)
const headerStyle = {
  position: 'fixed',
  top: '20px',
  insetInline: '0', // Magie : ça définit gauche et droite à 0 en une ligne
  margin: '0 auto', // Centre l'élément horizontalement
  width: '90%',
  maxWidth: '1200px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '15px 30px',
  background: 'rgba(255, 255, 255, 0.4)',
  backdropFilter: 'blur(15px)',
  WebkitBackdropFilter: 'blur(15px)',
  border: '1px solid rgba(255, 255, 255, 0.5)',
  borderRadius: '50px',
  zIndex: 1000,
  boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
  boxSizing: 'border-box' // Très important pour que le padding ne fasse pas déborder le header
};

const logoStyle = {
  fontSize: '1.5rem',
  fontWeight: '900',
  letterSpacing: '2px',
  color: '#4facfe'
};

const navStyle = {
  display: 'flex',
  gap: '20px',
  fontWeight: '500'
};

const btnStyle = {
  padding: '10px 20px',
  background: '#4facfe', 
  color: 'white',
  border: 'none',
  borderRadius: '25px',
  fontWeight: 'bold',
  cursor: 'pointer',
  boxShadow: '0 4px 15px rgba(79, 172, 254, 0.4)',
  fontSize: '0.9rem',
  whiteSpace: 'nowrap'
};

export default Header;