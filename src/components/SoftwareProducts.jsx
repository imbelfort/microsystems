import React, { useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { softwareProducts } from '../data/projectsData';
import ScreenshotFrame from './ScreenshotFrame';
import { usePreferences } from '../context/PreferencesContext';

export default function SoftwareProducts({ onSelectProject }) {
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const { t } = usePreferences();

  return (
    <section id="software" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ maxWidth: '820px', marginBottom: '48px' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 3.8vw, 3.1rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              marginBottom: '14px',
            }}
          >
            {t('Software & ', 'Software & ')}
            <span className="text-gradient-red">{t('Productos Propios', 'In-House Products')}</span>
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.04rem', lineHeight: 1.65 }}>
            {t(
              'Desarrollos propios de Microsystems creados para automatización de medios, control operativo, flujos internos y gestión comercial. Selecciona cualquier producto para ver su ficha técnica.',
              'In-house Microsystems products built for broadcast automation, operational control, internal workflows, and commercial management. Select any product to view its technical sheet.'
            )}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {softwareProducts.map((item) => {
            const isHovered = hoveredSlug === item.slug;
            const isInternal = item.visibility === 'Uso interno' || item.visibility === 'Privado';

            return (
              <div
                key={item.slug}
                onMouseEnter={() => setHoveredSlug(item.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                onClick={() => onSelectProject(item.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(item.slug);
                  }
                }}
                style={{
                  background: 'var(--surface-color)',
                  border: isHovered ? '1px solid var(--brand-red)' : '1px solid var(--surface-border)',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s ease',
                }}
              >
                <div>
                  <ScreenshotFrame
                    src={item.screenshot}
                    alt={item.name}
                    title={item.name}
                    hint={item.screenshotHint}
                    isPrivate={isInternal}
                    height="190px"
                  />

                  <div style={{ padding: '22px 24px 16px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '8px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: 'var(--brand-red)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}
                      >
                        {item.status}
                      </span>

                      {isInternal && <Lock size={14} color="var(--text-muted)" />}
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.38rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        marginBottom: '8px',
                      }}
                    >
                      {item.name}
                    </h3>

                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.9rem',
                        lineHeight: 1.6,
                        marginBottom: '16px',
                      }}
                    >
                      {item.shortDesc}
                    </p>

                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        borderTop: '1px solid var(--surface-border)',
                        paddingTop: '12px',
                      }}
                    >
                      {item.technologies.join(' · ')}
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 24px 20px' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      color: isHovered ? 'var(--brand-red)' : 'var(--text-primary)',
                      transition: 'color 0.15s ease',
                    }}
                  >
                    <span>{t('Ver ficha técnica', 'View technical sheet')}</span>
                    <ArrowRight size={15} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
