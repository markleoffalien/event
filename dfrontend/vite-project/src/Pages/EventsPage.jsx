import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar,
    MapPin,
    Users,
    ChevronLeft,
    ChevronRight,
    Search,
    Filter,
    Info,
    X
} from 'lucide-react';
import './EventsPage.css';

const EventsPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxImage, setLightboxImage] = useState('');
    const itemsPerPage = 6;

    // 15 Dummy Event Cards
    const allEvents = Array.from({ length: 15 }, (_, i) => ({
        id: i + 1,
        title: `${['Royal', 'Garden', 'Beach', 'Vintage', 'Classic', 'Modern'][i % 6]} ${['Wedding', 'Mehndi', 'Nikkah', 'Birthday'][i % 4]} ${i + 1}`,
        description: 'A beautiful and uniquely crafted event designed to create lasting memories. Our team ensures every detail reflects your personal style and vision for a truly magical experience.',
        date: `Oct ${10 + i}, 2026`,
        location: `${['Grand Palace, London', 'Crystal Lake, NY', 'Malibu Beach, CA', 'Heritage Fort, Jaipur'][i % 4]}`,
        guests: `${100 + (i * 20)}+`,
        image: `https://images.unsplash.com/photo-${[
            '1519167758481-83f550bb49b3',
            '1519741497674-611481863552',
            '1511285560929-80b456fea0bc',
            '1540575861501-7cf05a4b175a',
            '1606800052052-a08af7148866',
            '1465495976277-4387d4b0b4c6'
        ][i % 6]}?q=80&w=800&auto=format&fit=crop`,
        tag: i % 3 === 0 ? 'Premium' : i % 3 === 1 ? 'Featured' : 'Classic'
    }));

    const totalPages = Math.ceil(allEvents.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentEvents = allEvents.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const openLightbox = (imageUrl) => {
        setLightboxImage(imageUrl);
        setLightboxOpen(true);
    };

    return (
        <div className="events-page">
            {/* Hero Banner Area */}
            <section className="hero-wedding events-hero">
                <div className="hero-background">
                    <img
                        src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop"
                        alt="Elegant Garden Reception in Sunlight"
                    />
                    <div className="hero-overlay"></div>
                </div>

                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <h1 className="hero-title">
                        Our <span className="gradient-text">Celebrations</span>
                    </h1>
                    <p className="hero-subtitle">
                        Discover the magic we've created for couples around the world.
                        Every photo tells a story of love, joy, and unforgettable moments.
                    </p>
                </motion.div>

                <div className="hero-scroll-indicator">
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        ↓
                    </motion.div>
                </div>
            </section>

            {/* Filter & Search Bar (Optional Visuals) */}
            <div className="events-controls container">
                <div className="search-box">
                    <Search size={20} />
                    <input type="text" placeholder="Search events..." />
                </div>
                <div className="filter-options">
                    <button className="btn-filter"><Filter size={18} /> Filters</button>
                    <select className="sort-select">
                        <option>Latest First</option>
                        <option>Oldest First</option>
                        <option>By Popularity</option>
                    </select>
                </div>
            </div>

            {/* Events Grid */}
            <section className="events-grid-section container">
                <div className="events-list-grid">
                    {currentEvents.map((event, index) => (
                        <motion.div
                            key={event.id}
                            className="collection-card glass-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: (index % 3) * 0.1 }}
                        >
                            <div className="card-img-wrap" onClick={() => openLightbox(event.image)}>
                                <img src={event.image} alt={event.title} />
                                <span className="card-tag">{event.tag}</span>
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
                                <button className="btn-card-action" onClick={() => openLightbox(event.image)}>
                                    View Event Info <Info size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="pagination">
                    <button
                        className="btn-pagination"
                        onClick={() => paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        <ChevronLeft size={20} />
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i + 1}
                            className={`btn-pagination ${currentPage === i + 1 ? 'active' : ''}`}
                            onClick={() => paginate(i + 1)}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button
                        className="btn-pagination"
                        onClick={() => paginate(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </section>

            {/* Lightbox */}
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
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="lightbox-close" onClick={() => setLightboxOpen(false)}>
                                <X />
                            </button>
                            <img src={lightboxImage} alt="Event Full Size" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default EventsPage;
