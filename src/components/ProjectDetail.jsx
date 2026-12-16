import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Lock, MessageSquare, Image as ImageIcon } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function ProjectDetail({ project, onBack }) {
  const { t } = usePreferences();
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState({});

  useEffect(() => {
    setActiveImgIdx(0);
    setFailedSrcs({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project?.slug]);

  if (!project) return null;

  const gallery =
    Array.isArray(project.screenshots) && project.screenshots.length > 0
      ? project.screenshots
      : [
          {
            src: project.screenshot,
            hint: project.screenshotHint,
            caption: project.shortDesc,
          },
        ];

  const currentMedia = gallery[activeImgIdx] || gallery[0];
  const currentFailed = !!failedSrcs[currentMedia.src];

  const markFailed = (src) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  const whatsappText = t(
    `Hola Ishmael, vi la ficha técnica de *${project.name}* en la web de Microsystems y me gustaría consultar una solución similar para mi empresa.`,
    `Hi Ishmael, I saw the technical sheet for *${project.name}* on the Microsystems website and would like to inquire about a similar solution.`
  );
  const whatsappUrl = `https://wa.me/59160851148?text=${encodeURIComponent(whatsappText)}`;

  return (
    <article
      style={{
        minHeight: '100vh',
        background: 'var(--bg-color)',
        padding: '116px 0 96px',
      }}
    >
      <div className="container" style={{ maxWidth: '880px' }}>
        {/* Volver */}
        <button
          type="button"
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            padding: '4px 0',
            fontSize: '0.88rem',
            fontWeight: 600,
            cursor: 'pointer',
            marginBottom: '28px',
          }}
        >
          <ArrowLeft size={16} />
          <span>{t('Volver a Microsystems', 'Back to Microsystems')}</span>
        </button>

        {/* Encabezado estilo artículo / noticia */}
        <header style={{ marginBottom: '28px' }}>
          <div
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '1.1px',
              color: 'var(--brand-red)',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            {project.breadcrumb}
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              marginBottom: '14px',
            }}
          >
            {project.name}
          </h1>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: 'clamp(1.04rem, 1.4vw, 1.2rem)',
              lineHeight: 1.6,
              marginBottom: '22px',
            }}
          >
            {project.subtitle}
          </p>

          {/* Línea editorial de estado + enlaces */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '14px',
              paddingTop: '16px',
              paddingBottom: '16px',
              borderTop: '1px solid var(--surface-border)',
              borderBottom: '1px solid var(--surface-border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              {project.metrics.map((m, idx) => (
                <span key={idx}>
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{m.value}</strong>{' '}
                  {m.label}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                >
                  <span>{t('Visitar sitio', 'Visit site')}</span>
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Lock size={14} color="var(--brand-red)" />
                  <span>{project.status}</span>
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Imagen principal estilo fotografía de noticia + galería de múltiples capturas */}
        <figure style={{ margin: '0 0 42px 0' }}>
          {!currentFailed ? (
            <img
              src={currentMedia.src}
              alt={currentMedia.caption || project.name}
              onError={() => markFailed(currentMedia.src)}
              style={{
                width: '100%',
                maxHeight: '500px',
                objectFit: 'contain',
                background: 'var(--surface-elevated)',
                display: 'block',
                borderRadius: '6px',
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '320px',
                background: 'var(--surface-elevated)',
                borderRadius: '6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                color: 'var(--text-muted)',
                textAlign: 'center',
                padding: '24px',
              }}
            >
              <ImageIcon size={28} color="var(--brand-red)" />
              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {currentMedia.caption || project.name}
              </div>
              <div style={{ fontSize: '0.8rem' }}>
                {t('Espacio listo para captura en ', 'Ready for screenshot at ')}
                <code style={{ color: 'var(--text-secondary)' }}>{currentMedia.hint}</code>
              </div>
            </div>
          )}

          <figcaption
            style={{
              marginTop: '10px',
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '8px',
            }}
          >
            <span>{currentMedia.caption || project.shortDesc}</span>
            <span>
              {gallery.length > 1
                ? `${activeImgIdx + 1} / ${gallery.length}`
                : 'Microsystems'}
            </span>
          </figcaption>

          {/* Miniaturas / selector cuando el proyecto tiene 2 o más capturas */}
          {gallery.length > 1 && (
            <div
              style={{
                display: 'flex',
                gap: '10px',
                marginTop: '14px',
                flexWrap: 'wrap',
              }}
            >
              {gallery.map((item, idx) => {
                const isActive = idx === activeImgIdx;
                const thumbFailed = !!failedSrcs[item.src];
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    style={{
                      width: '132px',
                      height: '74px',
                      padding: 0,
                      borderRadius: '6px',
                      overflow: 'hidden',
                      border: isActive
                        ? '2px solid var(--brand-red)'
                        : '1px solid var(--surface-border-strong)',
                      background: 'var(--surface-elevated)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: isActive ? 1 : 0.7,
                      transition: 'opacity 0.15s ease, border-color 0.15s ease',
                    }}
                  >
                    {!thumbFailed ? (
                      <img
                        src={item.src}
                        alt={item.caption || `${project.name} ${idx + 1}`}
                        onError={() => markFailed(item.src)}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    ) : (
                      <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', padding: '6px' }}>
                        {t(`Captura ${idx + 1}`, `Shot ${idx + 1}`)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </figure>

        {/* Cuerpo de la noticia / caso de éxito en lectura fluida */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          <section>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '10px',
              }}
            >
              {t('El problema', 'The Problem')}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.8 }}>
              {project.problem}
            </p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '10px',
              }}
            >
              {t('La solución', 'The Solution')}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.8 }}>
              {project.solution}
            </p>
          </section>

          <section
            style={{
              paddingTop: '28px',
              borderTop: '1px solid var(--surface-border)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '36px',
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '14px',
                }}
              >
                {t('Características', 'Key Features')}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      fontSize: '0.95rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                    }}
                  >
                    <span style={{ color: 'var(--brand-red)', marginTop: '3px', flexShrink: 0 }}>
                      <Check size={16} strokeWidth={2.5} />
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '14px',
                }}
              >
                {t('Tecnologías utilizadas', 'Technologies Used')}
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 18px', marginBottom: '28px' }}>
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '0.94rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      paddingBottom: '4px',
                      borderBottom: '1px solid var(--surface-border-strong)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '12px 22px', fontSize: '0.9rem' }}
              >
                <MessageSquare size={16} />
                <span>{t('Consultar una solución similar', 'Inquire about a similar solution')}</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
