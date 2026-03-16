import { motion } from 'framer-motion';
import { Mail, Phone, Instagram, Globe } from 'lucide-react';

const Contact = () => {
  return (
    <section className="contact-section">
      <motion.div 
        className="contact-card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="contact-header">
          <h2>Travaillons Ensemble</h2>
          <p>Web Design | Production Musicale | Mixage</p>
        </div>

        <div className="contact-grid">
          {/* Infos de contact direct */}
          <div className="contact-info">
            <div className="info-item">
              <Phone size={20} color="#4facfe" />
              <span>01 91 69 02 92</span>
            </div>
            <div className="info-item">
              <Mail size={20} color="#4facfe" />
              <span>fbrchoueto@gmail.com</span>
            </div>
            <div className="info-item">
              <Instagram size={20} color="#4facfe" />
              <span>@hfr_officiel</span>
            </div>
          </div>

          {/* Petit formulaire rapide */}
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Ton Nom" />
            <input type="email" placeholder="Ton Email" />
            <textarea placeholder="Ton Projet (Web ou Musique ?)"></textarea>
            <button type="submit" className="submit-btn">Envoyer le Signal</button>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;