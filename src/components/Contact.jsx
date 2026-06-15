import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, User, Send } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="section" style={{ background: '#000000', borderTop: '1px solid var(--border-color)' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '400px'
                }}>

                    {/* Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{ textAlign: 'center', maxWidth: '600px' }}
                    >
                        <h2 style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1.1, marginBottom: '20px', letterSpacing: '-0.02em' }}>
                            Hablemos de tu <br />
                            <span className="text-gradient">Próximo Proyecto</span>
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '50px', fontSize: '1.15rem' }}>
                            Estamos listos para llevar tu idea al siguiente nivel. Contáctanos directamente.
                        </p>

                        <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                            gap: '50px'
                        }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                                <div style={{ color: 'var(--primary-color)' }}>
                                    <User size={32} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '8px' }}>WhatsApp/Celular</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        <a href="https://wa.me/59160851148" target="_blank" rel="noopener noreferrer" 
                                            style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}
                                            onMouseOver={(e) => e.target.style.color = 'var(--primary-color)'}
                                            onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                                            +591 608-51148
                                        </a>
                                        <a href="https://wa.me/59177390707" target="_blank" rel="noopener noreferrer" 
                                            style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}
                                            onMouseOver={(e) => e.target.style.color = 'var(--primary-color)'}
                                            onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                                            +591 773-90707
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                                <div style={{ color: 'var(--primary-color)' }}>
                                    <Mail size={32} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '8px' }}>Email</h4>
                                    <a href="mailto:erickbelfort@hotmail.es" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}
                                       onMouseOver={(e) => e.target.style.color = 'var(--primary-color)'}
                                       onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                                        erickbelfort@hotmail.es
                                    </a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                                <div style={{ color: 'var(--primary-color)' }}>
                                    <MapPin size={32} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '8px' }}>Ubicación</h4>
                                    <p style={{ color: 'var(--text-secondary)' }}>Santa Cruz de la Sierra, Bolivia</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
