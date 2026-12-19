import React, { useRef, useState } from 'react';
import { Smartphone, Globe, Database, Newspaper, Cpu, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function Services() {
  const { t } = usePreferences();
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const servicesList = [
    {
      icon: <Smartphone size={24} color="var(--brand-red)" />,
      title: t('Apps Móviles (Android y iPhone)', 'Mobile Apps (Android & iPhone)'),
      desc: t(
        'Creamos aplicaciones fáciles de usar para tus clientes o tu equipo, con diseño claro, datos protegidos y funcionamiento rápido desde cualquier celular.',
        'We build easy-to-use mobile apps for your customers or team, with clear design, protected data, and fast performance on any phone.'
      ),
      bullets: [
        t('Funciona en teléfonos Android y iPhone', 'Works on both Android and iPhone'),
        t('Protección de datos y conexiones seguras', 'Data protection and secure connections'),
        t('Estadísticas de uso para conocer mejor a tus clientes', 'Usage insights to understand your customers'),
        t('Avisos automáticos si ocurre algún error para solucionarlo rápido', 'Automatic error alerts for fast fixes'),
      ],
    },
    {
      icon: <Globe size={24} color="var(--brand-red)" />,
      title: t('Páginas Web Profesionales', 'Professional Websites'),
      desc: t(
        'Diseñamos sitios web rápidos, ordenados y pensados para que tus clientes te encuentren en Google, entiendan tus servicios y te escriban directo.',
        'We design fast, clean websites built so customers find you on Google, understand your services, and contact you directly.'
      ),
      bullets: [
        t('Se ve perfecto en celulares, tablets y computadoras', 'Looks great on phones, tablets, and computers'),
        t('Carga rápida incluso con muchas visitas al mismo tiempo', 'Fast loading even with heavy visitor traffic'),
        t('Probado antes de publicar para evitar fallos', 'Thoroughly tested before launch'),
        t('Fácil de actualizar cuando tu negocio crece', 'Easy to update as your business grows'),
      ],
    },
    {
      icon: <Database size={24} color="var(--brand-red)" />,
      title: t('Sistemas a Medida para tu Empresa', 'Custom Business Systems'),
      desc: t(
        'Reemplaza las planillas sueltas y cuadernos por un sistema propio que ordena tus ventas, inventario, cobros, contratos y reportes diarios.',
        'Replace scattered spreadsheets and notebooks with a custom system that organizes sales, inventory, billing, contracts, and daily reports.'
      ),
      bullets: [
        t('Control de ventas, pedidos, inventario y caja diaria', 'Sales, orders, inventory, and daily cash control'),
        t('Permisos separados para cada persona de tu equipo', 'Separate permissions for each team member'),
        t('Cobros por QR y recibos listos para imprimir', 'QR payments and ready-to-print receipts'),
        t('Reportes claros para saber cómo va tu negocio al instante', 'Clear reports to see how your business is doing anytime'),
      ],
    },
    {
      icon: <Newspaper size={24} color="var(--brand-red)" />,
      title: t('Portales de Noticias y Medios', 'News Portals & Digital Media'),
      desc: t(
        'Sitios web de alto tráfico para diarios, radios y medios digitales: desde implementaciones ágiles en WordPress hasta plataformas personalizadas a medida con gran alcance y optimización.',
        'High-traffic websites for newspapers, radio, and digital media: from agile WordPress setups to fully custom platforms with strong reach and speed optimization.'
      ),
      bullets: [
        t('Opciones ágiles en WordPress o desarrollo 100% personalizado', 'Agile WordPress setups or 100% custom development'),
        t('Preparado para alto tráfico y noticias virales sin caídas', 'Built for heavy traffic and viral breaking news without downtime'),
        t('Optimización de velocidad y buen posicionamiento en Google (SEO)', 'Speed optimization and strong Google search reach (SEO)'),
        t('Publicación rápida y lectura cómoda desde cualquier celular', 'Fast publishing and smooth reading on any mobile device'),
      ],
    },
    {
      icon: <Cpu size={24} color="var(--brand-red)" />,
      title: t('Administración de Servidores y Soporte', 'Server Management & Support'),
      desc: t(
        'Manejamos y administramos tus servidores en la nube o VPS por ti, para que tú te concentres en tu negocio mientras nosotros cuidamos la estabilidad, los respaldos y el soporte.',
        'We manage and administer your cloud or VPS servers for you, so you can focus on your business while we handle stability, backups, and support.'
      ),
      bullets: [
        t('Configuración y administración completa de servidores (sin que tú tengas que hacerlo)', 'Full server setup and administration so you never have to deal with it'),
        t('Copias de seguridad automáticas para proteger tu información', 'Automatic backups to protect your business data'),
        t('Correos con el nombre de tu empresa y redes ordenadas', 'Branded business email and organized office networks'),
        t('Soporte directo por WhatsApp cuando lo necesites', 'Direct WhatsApp support whenever you need it'),
      ],
    },
  ];

  const scrollToCard = (idx) => {
    const clamped = Math.max(0, Math.min(servicesList.length - 1, idx));
    setActiveIndex(clamped);
    if (trackRef.current && trackRef.current.children[clamped]) {
      trackRef.current.children[clamped].scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest',
      });
    }
  };

  const handleScroll = () => {
    if (!trackRef.current) return;
    const scrollLeft = trackRef.current.scrollLeft;
    const cardWidth = trackRef.current.firstChild?.offsetWidth || 350;
    const idx = Math.round(scrollLeft / (cardWidth + 22));
    setActiveIndex(Math.max(0, Math.min(servicesList.length - 1, idx)));
  };

  return (
    <section id="services" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Encabezado + controles del carrusel */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                color: 'var(--text-primary)',
                marginBottom: '12px',
              }}
            >
              {t('Qué Podemos Crear para ', 'What We Can Build for ')}
              <span className="text-gradient-red">{t('tu Negocio', 'Your Business')}</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.04rem', lineHeight: 1.65 }}>
              {t(
                'Herramientas claras, rápidas y fáciles de usar para ordenar tus ventas, atender mejor a tus clientes y ahorrar tiempo todos los días.',
                'Clear, fast, and easy-to-use tools to organize your sales, serve your customers better, and save time every day.'
              )}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              aria-label={t('Anterior', 'Previous')}
              disabled={activeIndex === 0}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                border: '1px solid var(--surface-border-strong)',
                background: 'var(--surface-color)',
                color: 'var(--text-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: activeIndex === 0 ? 'not-allowed' : 'pointer',
                opacity: activeIndex === 0 ? 0.4 : 1,
                transition: 'border-color 0.15s ease, opacity 0.15s ease',
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              aria-label={t('Siguiente', 'Next')}
              disabled={activeIndex === servicesList.length - 1}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                border: '1px solid var(--surface-border-strong)',
                background: 'var(--surface-color)',
                color: 'var(--text-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: activeIndex === servicesList.length - 1 ? 'not-allowed' : 'pointer',
                opacity: activeIndex === servicesList.length - 1 ? 0.4 : 1,
                transition: 'border-color 0.15s ease, opacity 0.15s ease',
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Pista horizontal del carrusel */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="services-carousel-track"
          style={{
            display: 'flex',
            gap: '22px',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            paddingTop: '6px',
            paddingBottom: '14px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {servicesList.map((srv, idx) => (
            <div
              key={idx}
              className="interactive-card"
              style={{
                flex: '0 0 min(360px, 84vw)',
                scrollSnapAlign: 'start',
                background: 'var(--surface-color)',
                border: '1px solid var(--surface-border)',
                borderRadius: '14px',
                padding: '28px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '18px',
              }}
            >
              <div>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: 'var(--brand-red-subtle)',
                    border: '1px solid rgba(230, 0, 40, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px',
                  }}
                >
                  {srv.icon}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.22rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    marginBottom: '10px',
                  }}
                >
                  {srv.title}
                </h3>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '18px' }}>
                  {srv.desc}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                  {srv.bullets.map((b, bi) => (
                    <div
                      key={bi}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '9px',
                        fontSize: '0.86rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.45,
                      }}
                    >
                      <span style={{ color: 'var(--brand-red)', marginTop: '2px', flexShrink: 0 }}>
                        <Check size={15} strokeWidth={2.5} />
                      </span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Puntos indicadores */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '18px' }}>
          {servicesList.map((srv, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={srv.title}
              style={{
                width: activeIndex === idx ? '26px' : '8px',
                height: '8px',
                borderRadius: '999px',
                border: 'none',
                background: activeIndex === idx ? 'var(--brand-red)' : 'var(--surface-border-strong)',
                cursor: 'pointer',
                transition: 'width 0.2s ease, background 0.2s ease',
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        .services-carousel-track::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
