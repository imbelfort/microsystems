import React from 'react';
import {
  ShoppingCart,
  Package,
  LayoutDashboard,
  Workflow,
  Globe,
  CreditCard,
  ArrowRight,
  Code2,
} from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function CustomDevelopment() {
  const { t } = usePreferences();

  const examples = [
    {
      icon: <ShoppingCart size={20} color="var(--brand-red)" />,
      title: t('Sistemas de ventas', 'Sales Systems'),
      desc: t('Punto de venta, facturación, cotizaciones y control de caja diaria.', 'Point of sale, billing, quotes, and daily cash control.'),
    },
    {
      icon: <Package size={20} color="var(--brand-red)" />,
      title: t('Gestión de inventarios', 'Inventory Management'),
      desc: t('Stock en tiempo real, alertas de reposición y trazabilidad por sucursal.', 'Real-time stock, restock alerts, and branch traceability.'),
    },
    {
      icon: <LayoutDashboard size={20} color="var(--brand-red)" />,
      title: t('Plataformas administrativas', 'Admin Platforms'),
      desc: t('Paneles internos con roles, permisos, reportes y métricas clave.', 'Internal dashboards with roles, permissions, reports, and KPIs.'),
    },
    {
      icon: <Workflow size={20} color="var(--brand-red)" />,
      title: t('Automatización de procesos', 'Process Automation'),
      desc: t('Flujos automáticos que eliminan tareas repetitivas y errores manuales.', 'Automated workflows that eliminate repetitive tasks and manual errors.'),
    },
    {
      icon: <Globe size={20} color="var(--brand-red)" />,
      title: t('Portales web', 'Web Portals'),
      desc: t('Portales corporativos, de clientes o medios digitales de alto tráfico.', 'Corporate, client, or high-traffic digital media portals.'),
    },
    {
      icon: <CreditCard size={20} color="var(--brand-red)" />,
      title: t('Integraciones y pasarelas de pago', 'Integrations & Payment Gateways'),
      desc: t('Conexión con APIs externas, cobros QR, bancos y servicios en la nube.', 'Connection with external APIs, QR payments, banks, and cloud services.'),
    },
  ];

  return (
    <section id="custom-dev" className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--surface-border)', borderBottom: '1px solid var(--surface-border)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          {/* Left column: Commercial message */}
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                marginBottom: '18px',
                color: 'var(--text-primary)',
              }}
            >
              {t('Tu negocio tiene necesidades únicas. ', 'Your business has unique needs. ')}
              <span className="text-gradient-red">
                {t('Tu software también debería serlo.', 'Your software should too.')}
              </span>
            </h2>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.02rem',
                lineHeight: 1.65,
                marginBottom: '28px',
              }}
            >
              {t(
                'No trabajamos únicamente con plantillas o soluciones prediseñadas. Diseñamos y programamos sistemas adaptados exactamente a los procesos, reglas de negocio y objetivos de tu empresa.',
                'We do not rely solely on templates or pre-built tools. We design and engineer systems tailored to your exact workflows, business rules, and goals.'
              )}
            </p>

            <a href="#contact" className="btn-primary">
              <span>{t('Cotizar solución a medida', 'Request custom quote')}</span>
              <ArrowRight size={17} />
            </a>
          </div>

          {/* Right column: 6 clean capability cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '14px',
            }}
          >
            {examples.map((item, idx) => (
              <div
                key={idx}
                className="interactive-card"
                style={{
                  background: 'var(--surface-color)',
                  border: '1px solid var(--surface-border)',
                  borderRadius: '12px',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '9px',
                    background: 'var(--brand-red-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.icon}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.98rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
