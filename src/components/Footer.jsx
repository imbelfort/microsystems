import React from 'react';
import { ArrowUp } from 'lucide-react';
import logo from '../assets/logomicrosystems.png';
import { usePreferences } from '../context/PreferencesContext';

export default function Footer() {
  const { t } = usePreferences();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { label: t('Inicio', 'Home'), href: '#hero' },
    { label: t('Soluciones', 'Solutions'), href: '#services' },
    { label: t('Portafolio', 'Portfolio'), href: '#portfolio' },
    { label: t('Nosotros', 'About'), href: '#nosotros' },
    { label: t('Contacto', 'Contact'), href: '#contact' },
  ];

  return (
    <footer
      style={{
        background: 'var(--footer-bg)',
        borderTop: '1px solid var(--surface-border)',
        padding: '46px 0 0',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '26px',
          }}
        >
          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src={logo} alt="Microsystems Logo" style={{ height: '34px', width: 'auto' }} />
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.25rem',
                  color: 'var(--text-primary)',
                }}
              >
                Micro Systems
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Santa Cruz de la Sierra, Bolivia
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', fontSize: '0.88rem' }}>
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                style={{ color: 'var(--text-secondary)', transition: 'color 0.15s ease' }}
                onMouseOver={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button
            type="button"
            onClick={scrollToTop}
            title={t('Subir al inicio', 'Back to top')}
            style={{
              background: 'var(--surface-color)',
              border: '1px solid var(--surface-border-strong)',
              color: 'var(--text-primary)',
              padding: '8px 12px',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8rem',
              fontWeight: 600,
            }}
          >
            <span>{t('Subir', 'Top')}</span>
            <ArrowUp size={14} />
          </button>
        </div>

        <div
          style={{
            paddingTop: '18px',
            borderTop: '1px solid var(--surface-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>© {new Date().getFullYear()} Micro Systems. {t('Todos los derechos reservados.', 'All rights reserved.')}</div>
          <div>{t('Desarrollo de Software · Automatización · Infraestructura', 'Software Engineering · Automation · Infrastructure')}</div>
        </div>
      </div>

      {/* Oversized subtle watermark wordmark */}
      <div
        aria-hidden="true"
        style={{
          width: '100%',
          overflow: 'hidden',
          userSelect: 'none',
          pointerEvents: 'none',
          marginTop: '24px',
          display: 'flex',
          justifyContent: 'center',
          lineHeight: 0.78,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(4.5rem, 15.5vw, 15rem)',
            letterSpacing: '-0.04em',
            color: 'var(--text-primary)',
            opacity: 0.055,
            whiteSpace: 'nowrap',
            transform: 'translateY(14%)',
          }}
        >
          Micro Systems
        </span>
      </div>
    </footer>
  );
}
