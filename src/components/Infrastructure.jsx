import React from 'react';
import { Server, Network, HardDrive, Mail } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function Infrastructure() {
  const { t } = usePreferences();

  const infraBlocks = [
    {
      icon: <Server size={22} color="var(--brand-red)" />,
      title: t('Servidores VPS & Virtualización', 'VPS Servers & Virtualization'),
      desc: t(
        'Despliegue, administración y respaldo de servidores Linux, Windows Server y entornos contenerizados con Docker para operación 24/7.',
        'Deployment, administration, and backup of Linux, Windows Server, and Dockerized environments for 24/7 operation.'
      ),
      stack: ['Linux', 'Windows Server', 'Docker', 'VPS'],
    },
    {
      icon: <Network size={22} color="var(--brand-red)" />,
      title: t('Redes Corporativas & Conectividad', 'Corporate Networks & Connectivity'),
      desc: t(
        'Configuración de routers MikroTik, segmentación de redes empresariales, control de acceso LDAP y continuidad de enlace.',
        'MikroTik routing, corporate network segmentation, LDAP access control, and reliable link continuity.'
      ),
      stack: ['MikroTik', 'VPN', 'LAN/WAN', 'LDAP'],
    },
    {
      icon: <HardDrive size={22} color="var(--brand-red)" />,
      title: t('Web de Alto Tráfico & Caché', 'High-Traffic Web & Caching'),
      desc: t(
        'Optimización de portales con Nginx, Cloudflare y bases de datos MySQL/PostgreSQL preparadas para picos intensos de audiencia.',
        'Portal optimization with Nginx, Cloudflare, and MySQL/PostgreSQL databases ready for heavy traffic spikes.'
      ),
      stack: ['Nginx', 'Cloudflare', 'MySQL', 'PostgreSQL'],
    },
    {
      icon: <Mail size={22} color="var(--brand-red)" />,
      title: t('Correo Corporativo & Soporte Continuo', 'Corporate Email & Ongoing Support'),
      desc: t(
        'Implementación de servicios de correo empresarial, respaldos automatizados y mantenimiento preventivo de entornos de trabajo.',
        'Corporate email services, automated backups, and preventive maintenance for business environments.'
      ),
      stack: [t('Correo Corporativo', 'Corporate Email'), 'Backups', t('Monitoreo', 'Monitoring'), t('Soporte', 'Support')],
    },
  ];

  return (
    <section id="infraestructura" className="section" style={{ background: 'var(--bg-secondary)' }}>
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
            {t('Servicios e ', 'Services & ')}
            <span className="text-gradient-red">{t('Infraestructura Empresarial', 'Enterprise Infrastructure')}</span>
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.04rem', lineHeight: 1.65 }}>
            {t(
              'Implementación de servidores, VPS, redes corporativas, servicios de correo y virtualización para que tus sistemas operen con estabilidad todos los días.',
              'Deployment of servers, VPS, corporate networks, email services, and virtualization so your systems run reliably every day.'
            )}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '22px',
          }}
        >
          {infraBlocks.map((block, idx) => (
            <div
              key={idx}
              style={{
                background: 'var(--surface-color)',
                border: '1px solid var(--surface-border)',
                borderRadius: '14px',
                padding: '26px 24px',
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
                  {block.icon}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.18rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    marginBottom: '8px',
                  }}
                >
                  {block.title}
                </h3>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {block.desc}
                </p>
              </div>

              <div
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  borderTop: '1px solid var(--surface-border)',
                  paddingTop: '12px',
                }}
              >
                {block.stack.join(' · ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
