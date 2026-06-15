import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section id="hero" style={{
            height: '100vh',
            minHeight: '600px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 style={{
                        fontSize: 'clamp(3rem, 5vw, 5.5rem)',
                        fontWeight: 700,
                        lineHeight: 1.1,
                        marginBottom: '24px',
                        letterSpacing: '-0.02em'
                    }}>
                        Software que impulsa <br />
                        <span className="text-gradient">tu Crecimiento</span>
                    </h1>

                    <p style={{
                        fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                        color: 'var(--text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto 40px',
                        lineHeight: 1.6
                    }}>
                        Desarrollamos sitios web, portales de noticias y sistemas a medida con tecnologías modernas como React, Vue y Supabase.
                    </p>

                    <motion.a
                        href="https://wa.me/59160851148"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        Cotizar Proyecto
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
