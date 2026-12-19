import React from 'react';
import { MessageCircle } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function WhatsAppFloat() {
  const { t } = usePreferences();

  const text = t(
    'Hola Ishmael, te escribo desde la web de Microsystems para consultar sobre un proyecto.',
    'Hi Ishmael, I am writing from the Microsystems website to inquire about a project.'
  );
  const url = `https://wa.me/59160851148?text=${encodeURIComponent(text)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('Escribir por WhatsApp', 'Chat on WhatsApp')}
      title={t('Escribir a Ishmael por WhatsApp (+591 608-51148)', 'Chat with Ishmael on WhatsApp (+591 608-51148)')}
      style={{
        position: 'fixed',
        right: '22px',
        bottom: '22px',
        zIndex: 95,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '9px',
        padding: '12px 18px',
        borderRadius: '999px',
        background: '#25D366',
        color: '#ffffff',
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: '0.88rem',
        textDecoration: 'none',
        border: '1px solid rgba(0, 0, 0, 0.08)',
        transition: 'transform 0.18s ease, background 0.18s ease',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.background = '#1ebe5d';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.background = '#25D366';
      }}
    >
      <MessageCircle size={19} strokeWidth={2.3} />
      <span>WhatsApp</span>
    </a>
  );
}
