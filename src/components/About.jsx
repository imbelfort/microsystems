import React from 'react';
import { Check } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function About() {
  const { t } = usePreferences();

  const pillars = [
    t(
      'Experiencia real en medios de comunicación, fundaciones y empresas privadas en Bolivia.',
      'Proven experience across media outlets, foundations, and private companies in Bolivia.'
    ),
    t(
      'Desarrollo a medida: desde portales públicos en Next.js y WordPress hasta sistemas internos privados de gestión, RRHH y contratos.',
      'Custom engineering: from public Next.js and WordPress portals to private internal management, HR, and contract systems.'
    ),
    t(
      'Infraestructura y servidores empresariales: administramos VPS, Linux, Windows Server, Docker, redes MikroTik, LDAP, Cloudflare, Nginx y correo corporativo.',
      'Enterprise infrastructure & servers: we manage VPS, Linux, Windows Server, Docker, MikroTik networks, LDAP, Cloudflare, Nginx, and corporate email.'
    ),
    t(
      'Trato directo, alcance claro desde el inicio y soporte continuo sin intermediarios.',
      'Direct communication, clear scope from day one, and ongoing support without middlemen.'
    ),
  ];

  const infraTags = ['VPS', 'Linux', 'Windows Server', 'Docker', 'MikroTik', 'Cloudflare', 'Nginx', 'LDAP'];

  return (
    <section id="nosotros" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '38px',
            alignItems: 'center',
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.6vw, 3rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '16px',
              }}
            >
              {t('Sobre ', 'About ')}
              <span className="text-gradient-red">Microsystems</span>
            </h2>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.7, marginBottom: '14px' }}>
              {t(
                'Somos una firma tecnológica con base en Santa Cruz de la Sierra dedicada al desarrollo de software a medida, automatización de procesos e infraestructura empresarial.',
                'We are a technology firm based in Santa Cruz de la Sierra dedicated to custom software development, process automation, and enterprise infrastructure.'
              )}
            </p>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '20px' }}>
              {t(
                'Además de programar plataformas web y sistemas internos, nos encargamos de los servidores, VPS, redes corporativas, respaldos y entornos de producción donde operan tus herramientas todos los días.',
                'Beyond building web platforms and internal systems, we also manage the servers, VPS, corporate networks, backups, and production environments your tools rely on every day.'
              )}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {infraTags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '5px 11px',
                    borderRadius: '6px',
                    background: 'var(--surface-color)',
                    border: '1px solid var(--surface-border)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div
            className="interactive-card"
            style={{
              background: 'var(--surface-color)',
              border: '1px solid var(--surface-border)',
              borderRadius: '14px',
              padding: '28px 26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {pillars.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  fontSize: '0.92rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.55,
                }}
              >
                <span style={{ color: 'var(--brand-red)', marginTop: '3px', flexShrink: 0 }}>
                  <Check size={17} strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
