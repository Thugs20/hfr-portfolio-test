import { motion } from 'framer-motion';

const VideoSection = () => {
  return (
    <section className="video-container">
      <motion.div 
        className="video-card"
        initial={{ opacity: 0, scale: 0.8, rotateX: 35 }} // Inclinaison plus forte au départ
        whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
      >
        <iframe 
          className="video-frame"
          src="https://www.youtube.com/embed/n92nDgErLKQ" 
          title="HFR - Sexy"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </motion.div>
      
      <motion.div 
        className="video-info"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <h2>Dernier Clip : Sexy</h2>
        <p>L'expression pure du Niveau au Top.</p>
      </motion.div>
    </section>
  );
};

export default VideoSection;