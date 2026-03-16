import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={footerStyle}>
      <div style={contentStyle}>
        {/* Le bloc qui posait problème était ici */}
        <div style={brandStyle}>
          <h3 style={logoStyle}>HFR</h3>
          <p style={taglineStyle}>Web Designer & Artiste</p>
        </div>

        <div style={copyrightStyle}>
          © {currentYear} HOUETO René Fabrice. <br />
          Tous droits réservés.
        </div>

        <motion.div 
          whileHover={{ scale: 1.1 }}
          style={statusStyle}
        >
          <span style={dotStyle}></span> Disponible pour de nouveaux projets
        </motion.div>
      </div>
    </footer>
  );
};

// --- LISTE DES STYLES (Vérifie bien que brandStyle est là) ---

const footerStyle = {
  padding: '60px 20px',
  background: '#ffffff',
  borderTop: '1px solid #e2e8f0',
  marginTop: '50px'
};

const contentStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '30px'
};

// Voici l'objet qui manquait :
const brandStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start'
};

const logoStyle = {
  fontSize: '1.5rem',
  fontWeight: '900',
  margin: 0,
  color: '#1e293b'
};

const taglineStyle = {
  fontSize: '0.9rem',
  color: '#64748b',
  margin: '5px 0 0 0'
};

const copyrightStyle = {
  fontSize: '0.85rem',
  color: '#94a3b8',
  textAlign: 'center'
};

const statusStyle = {
  fontSize: '0.85rem',
  fontWeight: '600',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 16px',
  background: '#f1f5f9',
  borderRadius: '20px',
  color: '#1e293b'
};

const dotStyle = {
  width: '8px',
  height: '8px',
  background: '#22c55e',
  borderRadius: '50%',
  display: 'inline-block'
};

export default Footer;