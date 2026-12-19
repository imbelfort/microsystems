import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function Plans() {
  const { t } = usePreferences();

  const plans = [
    {
      letter: 'A',
      name: t('Esencial', 'Essential'),
      badge: null,
      target: t(
        'Para negocios que buscan digitalizar su primer proceso clave con orden y rapidez.',
        'For businesses looking to digitize their first core process quickly and cleanly.'
      ),
      points: [
        t('Registro ágil de pedidos sin notas sueltas', 'Fast order registration without loose notes'),
        t('Base de datos centralizada de clientes', 'Centralized client database'),
        t('Control básico de catálogo y stock', 'Basic catalog and stock control'),
        t('Puesta en marcha rápida para tu equipo', 'Quick rollout for your team'),
      ],
      isFeatured: false,
    },
    {
      letter: 'B',
      name: t('Gestión Empresarial', 'Business Management'),
      badge: t('Recomendado', 'Recommended'),
      target: t(
        'Para empresas con equipo activo que necesitan coordinar ventas, inventario y reportes.',
        'For active teams that need to coordinate sales, inventory, and reporting.'
      ),
      points: [
        t('Control de ventas y stock en tiempo real', 'Real-time sales and stock control'),
        t('Roles y permisos por usuario', 'Role-based user permissions'),
        t('Reportes ejecutivos de ingresos y caja', 'Executive revenue and cash reports'),
        t('Acceso desde PC, celular o tablet', 'Access from PC, phone, or tablet'),
      ],
      isFeatured: true,
    },
    {
      letter: 'C',
      name: t('Gestión Integral', 'Integral Management'),
      badge: null,
      target: t(
        'Para empresas consolidadas que unifican todas sus áreas en una sola plataforma.',
        'For established companies unifying all departments into one platform.'
      ),
      points: [
        t('Conexión total: ventas, compras y almacén', 'Full connection: sales, purchasing, and warehouse'),
        t('Módulo CRM de seguimiento a clientes', 'CRM customer follow-up module'),
        t('Facturación y flujos contables automatizados', 'Automated billing and accounting workflows'),
        t('Desarrollo 100% a medida y soporte prioritario', '100% custom build with priority support'),
      ],
      isFeatured: false,
    },
  ];

  const getWhatsAppLink = (letter, name) => {
    const text = t(
      `Hola Ishmael, me interesa consultar el *Plan ${letter} (${name})* para mi empresa en Microsystems. ¿Podemos revisar los detalles?`,
      `Hi Ishmael, I am interested in *Plan ${letter} (${name})* from Microsystems for my company. Can we review the details?`
    );
    return `https://wa.me/59160851148?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="planes" className="section" style={{ background: 'var(--bg-color)' }}>
      <div className="container">
        <div style={{ maxWidth: '720px', margin: '0 auto 52px', textAlign: 'center' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.9rem, 3.6vw, 2.85rem)',
              fontWeight: 800,
              lineHeight: 1.12,
              color: 'var(--text-primary)',
              letterSpacing: '-0.025em',
              marginBottom: '14px',
            }}
          >
            {t('Elige el plan que impulsa tu ', 'Choose the plan that drives your ')}
            <span className="text-gradient-red">{t('crecimiento', 'growth')}</span>
          </h2>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.02rem',
              lineHeight: 1.6,
            }}
          >
            {t(
              'Soluciones escalables según el tamaño y los procesos de tu empresa.',
              'Scalable solutions tailored to your company size and workflows.'
            )}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '20px',
            alignItems: 'stretch',
          }}
        >
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.letter}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="interactive-card"
              style={{
                background: plan.isFeatured ? 'var(--surface-elevated)' : 'var(--surface-color)',
                border: plan.isFeatured
                  ? '1px solid var(--brand-red)'
                  : '1px solid var(--surface-border)',
                borderRadius: '16px',
                padding: '30px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '24px',
                boxShadow: plan.isFeatured ? '0 16px 40px var(--brand-red-glow)' : 'none',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: plan.isFeatured ? 'var(--brand-red)' : 'var(--text-muted)',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {t(`Plan ${plan.letter}`, `Plan ${plan.letter}`)}
                  </span>

                  {plan.badge && (
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'var(--brand-red)',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                      }}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    marginBottom: '10px',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {plan.name}
                </h3>

                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    lineHeight: 1.55,
                    paddingBottom: '20px',
                    borderBottom: '1px solid var(--surface-border)',
                    marginBottom: '20px',
                  }}
                >
                  {plan.target}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {plan.points.map((pt, pi) => (
                    <div
                      key={pi}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        fontSize: '0.88rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.45,
                      }}
                    >
                      <span style={{ color: 'var(--brand-red)', marginTop: '2px', flexShrink: 0 }}>
                        <Check size={15} strokeWidth={2.5} />
                      </span>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={getWhatsAppLink(plan.letter, plan.name)}
                target="_blank"
                rel="noopener noreferrer"
                className={plan.isFeatured ? 'btn-primary' : 'btn-secondary'}
                style={{
                  width: '100%',
                  borderRadius: '999px',
                  padding: '12px 20px',
                  fontSize: '0.9rem',
                }}
              >
                <span>{t('Solicitar cotización', 'Request quote')}</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
