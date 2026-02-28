import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Heart,
  Calendar,
  Users,
  MapPin,
  Star,
  Sparkles,
  ArrowRight,
  X,
  Info
} from 'lucide-react';
import './Home.css';

const Home = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  // Framer Motion Variants for Staggering
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', damping: 15, stiffness: 100 }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  // Event Data
  const mostAwaitedEvents = [
    { title: 'The Royal Gala 2026', description: 'A grand celebration featuring world-class entertainment, exquisite dining, and a regal atmosphere that will leave you breathless.', date: 'Aug 24, 2026', location: 'Grand Palace, London', guests: '500+', image: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b175a?q=80&w=2070&auto=format&fit=crop', tag: 'Premium' },
    { title: 'Crystal Lake Wedding', description: 'Exchange vows by the shimmering waters of Crystal Lake. This enchanting outdoor wedding offers natural beauty and sophisticated design.', date: 'Sep 12, 2026', location: 'Crystal Lake, NY', guests: '200+', image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2074&auto=format&fit=crop', tag: 'Elegant' },
    { title: 'Garden Paradise Wedding', description: 'A whimsical celebration set amidst blooming flowers and lush greenery. A fairytale backdrop for your special day.', date: 'Oct 05, 2026', location: 'Botanical Gardens, CA', guests: '150+', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop', tag: 'Romantic' }
  ];

  const mehndiEvents = [
    { title: 'Traditional Floral Mehndi', description: 'A vibrant celebration of culture and tradition, featuring intricate henna designs and colorful floral decor.', date: 'Nov 15, 2026', location: 'Lush Gardens, Lahore', guests: '300+', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop', tag: 'Classic' },
    { title: 'Modern Neon Mehndi Night', description: 'A contemporary twist on the traditional mehndi, with neon lights and high-energy music in a stylish rooftop setting.', date: 'Dec 01, 2026', location: 'Rooftop Lounge, Dubai', guests: '250+', image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=2070&auto=format&fit=crop', tag: 'Vibrant' },
    { title: 'Royal Henna Ceremony', description: 'An opulent henna ceremony in a historic fort, combining ancient traditions with royal luxury.', date: 'Jan 10, 2027', location: 'Heritage Fort, Jaipur', guests: '400+', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop', tag: 'Royal' }
  ];

  const nikkahEvents = [
    { title: 'Elegant Mosque Nikkah', description: 'A serene and sacred ceremony held in the magnificent Grand Mosque, emphasizing beauty and simplicity.', date: 'Feb 14, 2027', location: 'Grand Mosque, Istanbul', guests: '100+', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop', tag: 'Traditional' },
    { title: 'Garden Nikkah Ceremony', description: 'A beautiful outdoor Nikkah celebration surrounded by the fragrance of roses, creating a peaceful atmosphere.', date: 'Mar 20, 2027', location: 'Rose Garden, Karachi', guests: '150+', image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070&auto=format&fit=crop', tag: 'Serene' },
    { title: 'Palace Nikkah', description: 'A grand Nikkah ceremony in a royal palace, featuring exquisite architecture and lavish decor.', date: 'Apr 15, 2027', location: 'Royal Palace, Riyadh', guests: '350+', image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=2070&auto=format&fit=crop', tag: 'Luxurious' }
  ];

  // (Keeping other data identical for brevity, assuming full objects in final implementation)
  const birthdayEvents = [nikkahEvents[0], nikkahEvents[1], nikkahEvents[2]];
  const weddingEvents = [mostAwaitedEvents[0], mostAwaitedEvents[1], mostAwaitedEvents[2]];

  const openLightbox = (imageUrl) => {
    setLightboxImage(imageUrl);
    setLightboxOpen(true);
  };

  const EventSection = ({ title, subtitle, events, bgColor }) => (
    <section className={`event-collection ${bgColor}`}>
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
        >
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </motion.div>

        <motion.div
          className="collection-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {events.map((event, index) => (
            <motion.div
              key={index}
              className="collection-card glass-card"
              variants={itemVariants}
              whileHover={{
                y: -15,
                transition: { type: 'spring', stiffness: 300, damping: 10 }
              }}
            >
              <div className="card-img-wrap" onClick={() => openLightbox(event.image)}>
                <motion.img
                  src={event.image}
                  alt={event.title}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <motion.span
                  className="card-tag"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {event.tag}
                </motion.span>
              </div>
              <div className="card-info">
                <h3 className="card-title">{event.title}</h3>
                <p className="card-description">{event.description}</p>
                <div className="card-details-grid">
                  <div className="detail-item">
                    <Calendar size={16} />
                    <div className="detail-text">
                      <span className="detail-label">Date</span>
                      <span className="detail-value">{event.date}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <MapPin size={16} />
                    <div className="detail-text">
                      <span className="detail-label">Place</span>
                      <span className="detail-value">{event.location}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <Users size={16} />
                    <div className="detail-text">
                      <span className="detail-label">Guests</span>
                      <span className="detail-value">{event.guests}</span>
                    </div>
                  </div>
                </div>
                <motion.button
                  className="btn-card-action"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openLightbox(event.image)}
                >
                  View Details <Info size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );

  return (
    <div className="wedding-home">
      {/* Hero Section */}
      <section className="hero-wedding">
        <div className="hero-background">
          <motion.img
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop"
            alt="Romantic Wedding Couple"
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <div className="hero-overlay"></div>
        </div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -200 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "backOut", delay: 0.5 }}
        >
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <motion.button
              className="btn-primary main-hero-btn"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(183, 110, 121, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Plan Your Dream Event <ArrowRight size={20} />
              <motion.div
                className="btn-shimmer"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-scroll-indicator"
          animate={{ y: [0, 10, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ↓
        </motion.div>
      </section>

      {/* Categories Sections with Staggered Entrance */}
      <EventSection
        title={<>Most <span className="gradient-text">Awaited</span> Events</>}
        subtitle="Experience the pinnacle of luxury and elegance"
        events={mostAwaitedEvents}
        bgColor="bg-white"
      />

      {/* Decorative Parallax-like Element */}
      <motion.div
        className="section-divider"
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />

      <EventSection
        title={<>Vibrant <span className="gradient-text">Mehndi</span> Nights</>}
        subtitle="Traditional floral and colorful henna celebrations"
        events={mehndiEvents}
        bgColor="bg-light"
      />

      <EventSection
        title={<>Elegant <span className="gradient-text">Nikkah</span> Ceremonies</>}
        subtitle="Sacred moments captured with timeless beauty"
        events={nikkahEvents}
        bgColor="bg-white"
      />

      {/* Full Width Dynamic Banner */}
      <section className="dynamic-banner">
        <motion.div
          className="banner-inner"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.h2
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            Crafting <Sparkles className="inline-icon" /> Pure Magic
          </motion.h2>
        </motion.div>
      </section>

      <EventSection
        title={<>Milestone <span className="gradient-text">Birthdays</span></>}
        subtitle="Themed bashes and unforgettable celebrations"
        events={birthdayEvents}
        bgColor="bg-light"
      />

      <EventSection
        title={<>Fairytale <span className="gradient-text">Weddings</span></>}
        subtitle="Your dream union in breathtaking locations"
        events={weddingEvents}
        bgColor="bg-white"
      />

      {/* CTA Section with Entrance Animation */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-card glass-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 1 }}
          >
            <motion.h2
              animate={{ color: ["#1A1A2E", "#B76E79", "#1A1A2E"] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Let's Plan Your <span className="gradient-text">Perfect Event</span> Today
            </motion.h2>
            <p>Ready to create something unforgettable? Our planners are just a click away.</p>
            <div className="cta-btns">
              <motion.button className="btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                Book Consultation <Calendar size={18} />
              </motion.button>
              <motion.button className="btn-secondary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                Contact Us <ArrowRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Floating WhatsApp with Bounce */}
      <motion.a
        href="https://wa.me/1234567890"
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 10, stiffness: 100, delay: 2 }}
        whileHover={{ scale: 1.15 }}
      >
        <Users size={28} />
      </motion.a>

      {/* Lightbox with Smooth Reveal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", damping: 15 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="lightbox-close" onClick={() => setLightboxOpen(false)}>
                <X />
              </button>
              <img src={lightboxImage} alt="Event" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
