import React, { useState } from 'react';
import { MessageSquare, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function Contact() {
  const { t } = usePreferences();

  const projectOptions = [
    t('Plan A: Esencial', 'Plan A: Essential'),
    t('Plan B: Gestión Empresarial', 'Plan B: Business Management'),
    t('Plan C: Gestión Integral', 'Plan C: Integral Management'),
    t('App Móvil (Android / iOS)', 'Mobile App (Android / iOS)'),
    t('Sistema Web o Plataforma a Medida', 'Custom Web System or Platform'),
    t('Servidores, VPS & Soporte', 'Servers, VPS & Support'),
  ];

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [details, setDetails] = useState('');

  const buildWhatsAppUrl = (phone = '59160851148') => {
    const selectedLabel = projectOptions[selectedIdx] || projectOptions[0];
    const text = t(
      `Hola Ishmael, te escribo desde la web de Microsystems para cotizar un proyecto:\n• Requerimiento: ${selectedLabel}${
        details.trim() ? `\n• Detalle: ${details.trim()}` : ''
      }\n\n¿Podemos coordinar para revisar la propuesta?`,
      `Hi Ishmael, I am writing from the Microsystems website to request a quote:\n• Requirement: ${selectedLabel}${
        details.trim() ? `\n• Details: ${details.trim()}` : ''
      }\n\nCan we schedule a time to review the proposal?`
    );

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-color)' }}>
      <div className="container">
        <div style={{ maxWidth: '720px', margin: '0 auto 48px', textAlign: 'center' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              marginBottom: '14px',
            }}
          >
            {t('¿Tienes un proyecto en mente? ', 'Have a project in mind? ')}
            <span className="text-gradient-red">{t('Hagámoslo realidad.', "Let's make it happen.")}</span>
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.04rem', lineHeight: 1.6 }}>
            {t(
              'En Microsystems estamos listos para construir la solución digital que tu empresa necesita. Cuéntanos tu requerimiento o contáctanos de forma directa.',
              'At Microsystems we are ready to build the digital solution your company needs. Share your requirement or contact us directly.'
            )}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            alignItems: 'start',
          }}
        >
          {/* Formulario plano */}
          <div
            style={{
              background: 'var(--surface-color)',
              border: '1px solid var(--surface-border)',
              borderRadius: '16px',
              padding: '32px 28px',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '20px',
              }}
            >
              {t('Envía tu requerimiento por WhatsApp', 'Send your requirement via WhatsApp')}
            </h3>

            <div style={{ marginBottom: '22px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  marginBottom: '10px',
                }}
              >
                {t('1. ¿Qué solución necesitas para tu negocio?', '1. What solution does your business need?')}
              </label>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {projectOptions.map((opt, idx) => {
                  const isSelected = selectedIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '999px',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        background: isSelected ? 'var(--brand-red)' : 'var(--surface-subtle)',
                        border: isSelected ? '1px solid var(--brand-red)' : '1px solid var(--surface-border-strong)',
                        color: isSelected ? '#ffffff' : 'var(--text-primary)',
                        cursor: 'pointer',
                        transition: 'background 0.15s ease, border-color 0.15s ease',
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: '22px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  marginBottom: '10px',
                }}
              >
                {t('2. Cuéntanos brevemente sobre tu proyecto (opcional):', '2. Tell us briefly about your project (optional):')}
              </label>

              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={t(
                  'Ejemplo: Necesitamos controlar las ventas diarias y el stock de 2 sucursales con 3 usuarios...',
                  'Example: We need to track daily sales and inventory across 2 branches with 3 users...'
                )}
                rows={3}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  background: 'var(--input-bg)',
                  border: '1px solid var(--surface-border-strong)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  resize: 'none',
                  lineHeight: 1.5,
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <a
              href={buildWhatsAppUrl('59160851148')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '13px 20px', fontSize: '0.94rem' }}
            >
              <MessageSquare size={18} />
              <span>{t('Enviar Consulta a Ishmael por WhatsApp', 'Send Inquiry to Ishmael on WhatsApp')}</span>
              <ArrowRight size={17} />
            </a>
          </div>

          {/* Canales directos */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              className="interactive-card"
              style={{
                background: 'var(--surface-color)',
                border: '1px solid var(--surface-border)',
                borderRadius: '14px',
                padding: '22px 24px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    border: '1px solid var(--brand-red)',
                    background: 'var(--brand-red-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brand-red)',
                    flexShrink: 0,
                  }}
                >
                  <Phone size={18} />
                </div>

                <div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--brand-red)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {t('Atención & Cotizaciones', 'Direct Inquiries & Quotes')}
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', margin: '3px 0 8px' }}>
                    Ishmael Belfort
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <a
                      href="https://wa.me/59160851148"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--text-primary)', fontSize: '0.94rem', fontWeight: 600 }}
                    >
                      +591 608-51148 ({t('WhatsApp directo', 'Direct WhatsApp')})
                    </a>
                    <a
                      href="https://wa.me/59177390707"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}
                    >
                      +591 773-90707 ({t('Línea de soporte', 'Support line')})
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                background: 'var(--surface-color)',
                border: '1px solid var(--surface-border)',
                borderRadius: '14px',
                padding: '22px 24px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    border: '1px solid var(--surface-border-strong)',
                    background: 'var(--surface-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-primary)',
                    flexShrink: 0,
                  }}
                >
                  <Mail size={18} />
                </div>

                <div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {t('Correo Electrónico', 'Email')}
                  </div>
                  <div style={{ fontSize: '1.02rem', fontWeight: 700, color: 'var(--text-primary)', margin: '3px 0 4px' }}>
                    {t('Consultas & Propuestas Formales', 'Inquiries & Formal Proposals')}
                  </div>
                  <a href="mailto:erickbelfort@hotmail.es" style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    erickbelfort@hotmail.es
                  </a>
                </div>
              </div>
            </div>

            <div
              style={{
                background: 'var(--surface-color)',
                border: '1px solid var(--surface-border)',
                borderRadius: '14px',
                padding: '22px 24px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    border: '1px solid var(--surface-border-strong)',
                    background: 'var(--surface-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-primary)',
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={18} />
                </div>

                <div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {t('Ubicación', 'Location')}
                  </div>
                  <div style={{ fontSize: '1.02rem', fontWeight: 700, color: 'var(--text-primary)', margin: '3px 0 4px' }}>
                    Santa Cruz de la Sierra, Bolivia
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {t(
                      'Desarrollo de proyectos con alcance local, nacional e internacional.',
                      'Software development for local, national, and international clients.'
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
