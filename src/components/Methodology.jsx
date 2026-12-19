import React from 'react';
import { usePreferences } from '../context/PreferencesContext';

export default function Methodology() {
  const { t } = usePreferences();

  const steps = [
    {
      num: '01',
      title: t('Escuchamos tu necesidad', 'We listen to your needs'),
      desc: t('Entendemos tu operación actual, tus objetivos comerciales y los cuellos de botella de tu equipo.', 'We understand your current operation, business goals, and team bottlenecks.'),
    },
    {
      num: '02',
      title: t('Analizamos y planificamos', 'We analyze and plan'),
      desc: t('Definimos el alcance técnico, arquitectura, tiempos de entrega y prioridades del proyecto.', 'We define technical scope, architecture, delivery milestones, and priorities.'),
    },
    {
      num: '03',
      title: t('Diseñamos la solución', 'We design the solution'),
      desc: t('Creamos interfaces limpias, intuitivas y enfocadas en la experiencia real de quienes la usarán.', 'We craft clean, intuitive interfaces focused on real-world usability.'),
    },
    {
      num: '04',
      title: t('Desarrollamos e implementamos', 'We build and deploy'),
      desc: t('Programamos con estándares modernos, realizamos pruebas rigurosas y ponemos el sistema en producción.', 'We engineer with modern standards, test thoroughly, and deploy to production.'),
    },
    {
      num: '05',
      title: t('Brindamos soporte y mantenimiento', 'We provide support & maintenance'),
      desc: t('Acompañamos la evolución de tu plataforma con monitoreo, mejoras continuas y soporte directo.', 'We support your platform growth with monitoring, continuous improvements, and direct assistance.'),
    },
  ];

  return (
    <section id="methodology" className="section">
      <div className="container">
        <div style={{ maxWidth: '640px', marginBottom: '48px' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
              fontWeight: 800,
              marginBottom: '12px',
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
            }}
          >
            {t('Cómo convertimos una idea en software real', 'How we turn an idea into real software')}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.6 }}>
            {t(
              'Un proceso claro, transparente y ordenado de principio a fin para garantizar resultados medibles.',
              'A clear, transparent, and structured process from start to finish to ensure measurable results.'
            )}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '18px',
          }}
        >
          {steps.map((step) => (
            <div
              key={step.num}
              className="interactive-card"
              style={{
                background: 'var(--surface-color)',
                border: '1px solid var(--surface-border)',
                borderRadius: '12px',
                padding: '24px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                position: 'relative',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  color: 'var(--brand-red)',
                  lineHeight: 1,
                }}
              >
                {step.num}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.02rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  lineHeight: 1.3,
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontSize: '0.86rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.55,
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
