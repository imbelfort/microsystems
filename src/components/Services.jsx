import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Smartphone,
    Globe,
    Database,
    Server,
    Wrench,
    Check,
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function Services() {
    const { t } = usePreferences();
    const [activeIndex, setActiveIndex] = useState(0);

    const servicesList = [
        {
            short: t('Web a medida', 'Custom Web'),
            icon: <Globe size={22} color="var(--brand-red)" />,
            title: t('Desarrollo web a medida', 'Custom Web Development'),
            desc: t(
                'Páginas corporativas, tiendas online, plataformas web y portales personalizados pensados para convertir visitas en clientes.',
                'Corporate websites, online stores, web platforms, and custom portals built to turn visitors into customers.'
            ),
            bullets: [
                t('Diseño exclusivo alineado a la identidad de tu marca', 'Custom design aligned with your brand identity'),
                t('Optimización de velocidad y posicionamiento en Google (SEO)', 'Speed optimization and Google SEO'),
                t('Integración con formularios, WhatsApp y pasarelas de pago', 'Forms, WhatsApp, and payment gateway integrations'),
            ],
        },
        {
            short: t('Sistemas', 'Systems'),
            icon: <Database size={22} color="var(--brand-red)" />,
            title: t('Desarrollo de sistemas empresariales', 'Enterprise Systems Development'),
            desc: t(
                'Software de gestión, inventarios, ventas, POS, automatización y plataformas administrativas adaptadas a tu operación.',
                'Management software, inventory, sales, POS, automation, and admin platforms tailored to your operation.'
            ),
            bullets: [
                t('Control de ventas, pedidos, inventario y caja diaria', 'Sales, orders, inventory, and daily cash control'),
                t('Roles y permisos por usuario para tu equipo', 'User roles and permissions for your team'),
                t('Cobros por QR, facturación y reportes en tiempo real', 'QR payments, billing, and real-time reports'),
            ],
        },
        {
            short: t('Apps', 'Apps'),
            icon: <Smartphone size={22} color="var(--brand-red)" />,
            title: t('Aplicaciones y soluciones digitales', 'Apps & Digital Solutions'),
            desc: t(
                'Desarrollo de herramientas personalizadas para necesidades específicas de cada negocio, en web, escritorio o móvil.',
                'Custom-built tools for specific business needs across web, desktop, or mobile.'
            ),
            bullets: [
                t('Aplicaciones móviles para Android y iPhone', 'Mobile apps for Android and iPhone'),
                t('Software de escritorio de alto rendimiento', 'High-performance desktop software'),
                t('Conexión con APIs, servicios externos y bases de datos', 'Integration with APIs, external services, and databases'),
            ],
        },
        {
            short: t('Soporte', 'Support'),
            icon: <Wrench size={22} color="var(--brand-red)" />,
            title: t('Soporte técnico empresarial', 'Enterprise Technical Support'),
            desc: t(
                'Diagnóstico, mantenimiento, reparación y optimización de equipos informáticos para mantener tu operación sin pausas.',
                'Diagnostics, maintenance, repair, and optimization of IT equipment to keep your business running smoothly.'
            ),
            bullets: [
                t('Mantenimiento preventivo y correctivo de equipos', 'Preventive and corrective hardware maintenance'),
                t('Optimización de rendimiento y limpieza de sistemas', 'Performance optimization and system cleanup'),
                t('Respaldo de información y atención ágil presencial o remota', 'Data backup and fast on-site or remote support'),
            ],
        },
        {
            short: t('Redes', 'Networks'),
            icon: <Server size={22} color="var(--brand-red)" />,
            title: t('Infraestructura y redes', 'Infrastructure & Networks'),
            desc: t(
                'Instalación, configuración, mantenimiento y soporte de infraestructura tecnológica, servidores y redes corporativas.',
                'Installation, configuration, maintenance, and support for IT infrastructure, servers, and corporate networks.'
            ),
            bullets: [
                t('Configuración de servidores VPS, nube y locales', 'VPS, cloud, and on-premise server setup'),
                t('Diseño y ordenamiento de redes empresariales', 'Enterprise network design and organization'),
                t('Copias de seguridad automáticas y monitoreo 24/7', 'Automated backups and 24/7 monitoring'),
            ],
        },
    ];

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + servicesList.length) % servicesList.length);
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % servicesList.length);
    };

    return (
        <section
            id="services"
            className="section"
            style={{
                background: 'var(--bg-secondary)',
                borderTop: '1px solid var(--surface-border)',
                borderBottom: '1px solid var(--surface-border)',
                overflow: 'hidden',
            }}
        >
            <div className="container">
                <div style={{ maxWidth: '720px', margin: '0 auto 44px', textAlign: 'center' }}>
                    <h2
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)',
                            fontWeight: 800,
                            lineHeight: 1.12,
                            letterSpacing: '-0.025em',
                            color: 'var(--text-primary)',
                            marginBottom: '14px',
                        }}
                    >
                        {t('Tu negocio tiene necesidades únicas. ', 'Your business has unique needs. ')}
                        <span className="text-gradient-red">
                            {t('Tu software también debería serlo.', 'Your software should too.')}
                        </span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.6 }}>
                        {t(
                            'No trabajamos únicamente con soluciones prediseñadas. Desarrollamos páginas web, sistemas empresariales y aplicaciones a medida, respaldados por soporte técnico e infraestructura.',
                            'We do not rely solely on pre-built templates. We engineer custom websites, enterprise systems, and tailored applications backed by IT support and infrastructure.'
                        )}
                    </p>
                </div>

                {/* Lateral stacked deck */}
                <div
                    style={{
                        position: 'relative',
                        height: '390px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '28px',
                    }}
                >
                    {servicesList.map((srv, idx) => {
                        const total = servicesList.length;
                        let offset = idx - activeIndex;
                        if (offset > total / 2) offset -= total;
                        if (offset < -total / 2) offset += total;

                        const isActive = offset === 0;
                        const absOffset = Math.abs(offset);
                        const isVisible = absOffset <= 2;

                        if (!isVisible) return null;

                        return (
                            <motion.div
                                key={idx}
                                onClick={() => !isActive && setActiveIndex(idx)}
                                drag={isActive ? 'x' : false}
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.25}
                                onDragEnd={(_, info) => {
                                    if (info.offset.x < -50 || info.velocity.x < -300) {
                                        handleNext();
                                    } else if (info.offset.x > 50 || info.velocity.x > 300) {
                                        handlePrev();
                                    }
                                }}
                                whileDrag={{ scale: 0.98, cursor: 'grabbing' }}
                                initial={false}
                                animate={{
                                    x: offset * 240,
                                    scale: isActive ? 1 : 1 - absOffset * 0.1,
                                    opacity: isActive ? 1 : Math.max(0.35, 0.78 - absOffset * 0.2),
                                    zIndex: 10 - absOffset,
                                }}
                                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                                style={{
                                    position: 'absolute',
                                    width: 'min(440px, 88vw)',
                                    background: 'var(--surface-color)',
                                    border: isActive
                                        ? '1px solid var(--brand-red)'
                                        : '1px solid var(--surface-border-strong)',
                                    borderRadius: '16px',
                                    padding: '28px 26px',
                                    cursor: isActive ? 'grab' : 'pointer',
                                    touchAction: 'pan-y',
                                    boxShadow: isActive
                                        ? '0 20px 50px rgba(0, 0, 0, 0.28)'
                                        : '0 8px 24px rgba(0, 0, 0, 0.14)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    gap: '16px',
                                }}
                            >
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                                        <div
                                            style={{
                                                width: '44px',
                                                height: '44px',
                                                borderRadius: '10px',
                                                background: 'var(--brand-red-subtle)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            {srv.icon}
                                        </div>
                                        <span
                                            style={{
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '0.75rem',
                                                fontWeight: 700,
                                                color: 'var(--text-muted)',
                                            }}
                                        >
                                            0{idx + 1} / 0{servicesList.length}
                                        </span>
                                    </div>

                                    <h3
                                        style={{
                                            fontFamily: 'var(--font-display)',
                                            fontSize: '1.22rem',
                                            fontWeight: 700,
                                            color: 'var(--text-primary)',
                                            marginBottom: '10px',
                                            lineHeight: 1.25,
                                        }}
                                    >
                                        {srv.title}
                                    </h3>

                                    <p
                                        style={{
                                            color: 'var(--text-secondary)',
                                            fontSize: '0.9rem',
                                            lineHeight: 1.55,
                                            marginBottom: '16px',
                                        }}
                                    >
                                        {srv.desc}
                                    </p>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {srv.bullets.map((b, bi) => (
                                            <div
                                                key={bi}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    gap: '8px',
                                                    fontSize: '0.84rem',
                                                    color: 'var(--text-secondary)',
                                                    lineHeight: 1.4,
                                                }}
                                            >
                                                <span style={{ color: 'var(--brand-red)', marginTop: '2px', flexShrink: 0 }}>
                                                    <Check size={14} strokeWidth={2.5} />
                                                </span>
                                                <span>{b}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <a
                                    href="#contact"
                                    onClick={(e) => e.stopPropagation()}
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        fontSize: '0.88rem',
                                        fontWeight: 600,
                                        color: 'var(--brand-red)',
                                        paddingTop: '12px',
                                        borderTop: '1px solid var(--surface-border)',
                                    }}
                                >
                                    <span>{t('Cotizar este servicio', 'Quote this service')}</span>
                                    <ArrowUpRight size={16} />
                                </a>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom quick-access pill bar + prev/next */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                        gap: '8px',
                    }}
                >
                    <button
                        type="button"
                        onClick={handlePrev}
                        aria-label={t('Servicio anterior', 'Previous service')}
                        style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '999px',
                            border: '1px solid var(--surface-border-strong)',
                            background: 'var(--surface-color)',
                            color: 'var(--text-primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                        }}
                    >
                        <ChevronLeft size={16} />
                    </button>

                    {servicesList.map((srv, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: '999px',
                                    border: isActive
                                        ? '1px solid var(--brand-red)'
                                        : '1px solid var(--surface-border-strong)',
                                    background: isActive ? 'var(--brand-red)' : 'var(--surface-color)',
                                    color: isActive ? '#ffffff' : 'var(--text-secondary)',
                                    fontSize: '0.84rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                }}
                            >
                                {srv.short}
                            </button>
                        );
                    })}

                    <button
                        type="button"
                        onClick={handleNext}
                        aria-label={t('Siguiente servicio', 'Next service')}
                        style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '999px',
                            border: '1px solid var(--surface-border-strong)',
                            background: 'var(--surface-color)',
                            color: 'var(--text-primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                        }}
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    );
}
