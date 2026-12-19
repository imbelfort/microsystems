import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { allProjects } from '../data/projectsData';
import ScreenshotFrame from './ScreenshotFrame';
import { usePreferences } from '../context/PreferencesContext';

export default function Portfolio({ onSelectProject }) {
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [filter, setFilter] = useState('all');
  const { t } = usePreferences();

  const filteredProjects = allProjects.filter((item) => {
    if (filter === 'live') return Boolean(item.liveUrl);
    if (filter === 'software') return item.section === 'software' || item.isPrivate;
    return true;
  });

  const filterTabs = [
    { id: 'all', label: t('Todos', 'All') },
    { id: 'live', label: t('Webs en vivo', 'Live Websites') },
    { id: 'software', label: t('Software y Sistemas', 'Software & Systems') },
  ];

  return (
    <section id="portfolio" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '44px',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.1rem, 3.8vw, 3.1rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '12px',
              }}
            >
              {t('Portafolio de ', 'Project ')}
              <span className="text-gradient-red">{t('Trabajos', 'Portfolio')}</span>
            </h2>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.04rem', lineHeight: 1.65 }}>
              {t(
                'Sitios web en producción, sistemas corporativos privados y software propio desarrollado por Microsystems. Selecciona cualquier proyecto para ver su ficha técnica.',
                'Live websites, private enterprise systems, and in-house software built by Microsystems. Select any project to view its technical sheet.'
              )}
            </p>
          </div>

          {/* Filtro simple y plano */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '999px',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: isActive ? 'var(--brand-red)' : 'var(--surface-color)',
                    color: isActive ? '#ffffff' : 'var(--text-secondary)',
                    border: isActive ? '1px solid var(--brand-red)' : '1px solid var(--surface-border-strong)',
                    transition: 'background 0.15s ease, color 0.15s ease',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="portfolio-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {filteredProjects.map((p) => {
            const isHovered = hoveredSlug === p.slug;
            const isInternal = p.isPrivate || p.visibility === 'Uso interno' || p.visibility === 'Privado';

            return (
              <div
                key={p.slug}
                className="interactive-card"
                onMouseEnter={() => setHoveredSlug(p.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                style={{
                  background: 'var(--surface-color)',
                  border: isHovered ? '1px solid var(--brand-red)' : '1px solid var(--surface-border)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'border-color 0.2s ease',
                }}
              >
                <div>
                  <div
                    onClick={() => onSelectProject(p.slug)}
                    style={{
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      borderBottom: '1px solid var(--surface-border)',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        zIndex: 2,
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'rgba(15, 23, 42, 0.78)',
                        backdropFilter: 'blur(6px)',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                    >
                      {isInternal ? (
                        <Lock size={11} color="var(--brand-red)" />
                      ) : (
                        <span
                          style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            background: '#22c55e',
                          }}
                        />
                      )}
                      <span>{p.status}</span>
                    </span>
                    <ScreenshotFrame
                      src={p.screenshot}
                      alt={p.name}
                      title={p.name}
                      hint={p.screenshotHint}
                      isPrivate={isInternal}
                      height="185px"
                    />
                  </div>

                  <div style={{ padding: '22px 24px 16px' }}>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--brand-red)',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        marginBottom: '6px',
                      }}
                    >
                      {p.category || p.visibility}
                    </div>

                    <h3
                      onClick={() => onSelectProject(p.slug)}
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.38rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        marginBottom: '8px',
                        cursor: 'pointer',
                      }}
                    >
                      {p.name}
                    </h3>

                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.9rem',
                        lineHeight: 1.6,
                        marginBottom: '16px',
                      }}
                    >
                      {p.shortDesc}
                    </p>

                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        borderTop: '1px solid var(--surface-border)',
                        paddingTop: '12px',
                      }}
                    >
                      {p.technologies.join(' · ')}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: '0 24px 20px',
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(p.slug)}
                    className="btn-secondary"
                    style={{
                      flex: 1,
                      minWidth: '140px',
                      padding: '9px 14px',
                      fontSize: '0.84rem',
                    }}
                  >
                    <span>{t('Ver ficha técnica', 'View technical sheet')}</span>
                    <ArrowRight size={15} />
                  </button>

                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{
                        padding: '9px 14px',
                        fontSize: '0.84rem',
                      }}
                    >
                      <span>{t('Visitar', 'Visit')}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .portfolio-grid::-webkit-scrollbar {
          display: none;
        }
        @media (max-width: 768px) {
          .portfolio-grid {
            display: flex !important;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 16px !important;
            padding-bottom: 8px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .portfolio-grid > div {
            flex: 0 0 86%;
            scroll-snap-align: start;
          }
        }
      `}</style>
    </section>
  );
}
