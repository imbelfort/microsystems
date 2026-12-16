import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function Plans() {
  const [hoveredPlan, setHoveredPlan] = useState(null);
  const { t } = usePreferences();

  const plans = [
    {
      letter: 'A',
      name: t('Esencial', 'Essential'),
      target: t(
        'Para empresas que están empezando y buscan digitalizar su primer proceso con orden.',
        'For businesses getting started and looking to digitize their first core process.'
      ),
      achieve: t(
        'Ideal para empresas que están empezando y quieren resolver una necesidad concreta. Por ejemplo, registrar pedidos, organizar clientes o llevar el control básico de sus productos.',
        'Ideal for growing businesses looking to solve a concrete need: registering orders, organizing clients, or keeping basic product control.'
      ),
      points: [
        t('Registro ágil de pedidos sin pérdidas de notas ni confusiones', 'Fast order registration without lost notes'),
        t('Base de datos centralizada y ordenada de tus clientes', 'Centralized and organized client database'),
        t('Control básico de catálogo de productos y stock disponible', 'Basic product catalog and available stock control'),
        t('Puesta en marcha rápida con uso sencillo para todo tu equipo', 'Quick rollout with simple everyday usability'),
      ],
      isFeatured: false,
    },
    {
      letter: 'B',
      name: t('Gestión Empresarial', 'Business Management'),
      target: t(
        'Para empresas con equipo de trabajo activo que necesitan coordinar tareas y supervisión.',
        'For companies with an active team that need task coordination and oversight.'
      ),
      achieve: t(
        'Para empresas que ya tienen un equipo y necesitan coordinar varias tareas. Por ejemplo, controlar ventas e inventario, asignar permisos al personal y consultar reportes desde un mismo sistema.',
        'For companies with a team that need to coordinate multiple tasks: sales and inventory control, staff permissions, and unified reporting.'
      ),
      points: [
        t('Control simultáneo de ventas y stock en tiempo real', 'Simultaneous real-time sales and stock control'),
        t('Asignación de permisos y roles de acceso según cada empleado', 'Role-based permissions for every team member'),
        t('Reportes ejecutivos de ingresos, cobros y rendimiento diario', 'Executive reports on revenue and daily performance'),
        t('Acceso simultáneo desde cualquier computadora, celular o tablet', 'Simultaneous access from PC, phone, or tablet'),
      ],
      isFeatured: true,
    },
    {
      letter: 'C',
      name: t('Gestión Integral', 'Integral Management'),
      target: t(
        'Para empresas consolidadas que requieren unificar todas sus áreas en un solo lugar.',
        'For established companies that want to unify all departments in one platform.'
      ),
      achieve: t(
        'Para empresas que quieren conectar áreas completas en una sola plataforma. El proyecto puede integrar ventas, seguimiento de clientes, compras, inventario, facturación y contabilidad, según el alcance acordado.',
        'For companies connecting entire departments in a single platform: sales, CRM, purchasing, inventory, billing, and accounting.'
      ),
      points: [
        t('Conexión total entre ventas, compras, almacenes y cobranzas', 'Full connection across sales, purchasing, and inventory'),
        t('Módulo de seguimiento y atención personalizada a clientes (CRM)', 'Customer tracking and follow-up module (CRM)'),
        t('Integración con facturación y flujos contables automatizados', 'Billing and automated accounting workflows'),
        t('Software 100% a la medida con soporte prioritario continuo', '100% custom software with priority support'),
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
        <div style={{ maxWidth: '820px', margin: '0 auto 52px', textAlign: 'center' }}>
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
            {t('Elige el Plan que Impulsará el ', 'Choose the Plan That Drives Your ')}
            <span className="text-gradient-red">{t('Crecimiento de tu Empresa', 'Business Growth')}</span>
          </h2>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: 'clamp(1rem, 1.2vw, 1.1rem)',
              lineHeight: 1.65,
              maxWidth: '680px',
              margin: '0 auto',
            }}
          >
            {t(
              'Construimos cada sistema a la medida según el momento de tu negocio: desde resolver una necesidad puntual hasta centralizar todas tus áreas operativas.',
              'We tailor every system to your company stage: from solving a specific operational need to unifying all departments.'
            )}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '24px',
            alignItems: 'stretch',
            marginBottom: '36px',
          }}
        >
          {plans.map((p) => {
            const isHovered = hoveredPlan === p.letter;
            const isPlanB = p.isFeatured;

            return (
              <div
                key={p.letter}
                className="interactive-card"
                onMouseEnter={() => setHoveredPlan(p.letter)}
                onMouseLeave={() => setHoveredPlan(null)}
                style={{
                  background: 'var(--surface-color)',
                  border: isPlanB
                    ? '1px solid var(--brand-red)'
                    : isHovered
                    ? '1px solid var(--surface-border-strong)'
                    : '1px solid var(--surface-border)',
                  borderRadius: '14px',
                  padding: '32px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'border-color 0.2s ease',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      marginBottom: '22px',
                    }}
                  >
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        border: isPlanB
                          ? '1px solid var(--brand-red)'
                          : '1px solid var(--surface-border-strong)',
                        background: isPlanB ? 'var(--brand-red-subtle)' : 'var(--surface-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.8rem',
                        fontWeight: 600,
                        color: isPlanB ? 'var(--brand-red)' : 'var(--text-primary)',
                        marginBottom: '14px',
                      }}
                    >
                      {p.letter}
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.48rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        marginBottom: '8px',
                      }}
                    >
                      {t(`Plan ${p.name}`, `${p.name} Plan`)}
                    </h3>

                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                      {p.target}
                    </p>
                  </div>

                  <div
                    style={{
                      height: '1px',
                      background: 'var(--surface-border)',
                      marginBottom: '20px',
                    }}
                  />

                  <div
                    style={{
                      background: 'var(--surface-subtle)',
                      borderLeft: `3px solid ${isPlanB ? 'var(--brand-red)' : 'var(--surface-border-strong)'}`,
                      padding: '14px 16px',
                      borderRadius: '0 8px 8px 0',
                      marginBottom: '22px',
                    }}
                  >
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
                      {t('¿Qué puedes lograr?', 'What can you achieve?')}
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                      {p.achieve}
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                    {p.points.map((pt, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          fontSize: '0.86rem',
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
                  href={getWhatsAppLink(p.letter, p.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={isPlanB ? 'btn-primary' : 'btn-secondary'}
                  style={{ width: '100%', justifyContent: 'center', padding: '12px 18px', fontSize: '0.9rem' }}
                >
                  <span>{t(`Consultar Plan ${p.letter}`, `Inquire Plan ${p.letter}`)}</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
