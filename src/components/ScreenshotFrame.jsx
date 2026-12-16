import React, { useState } from 'react';
import { Image as ImageIcon, Lock } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function ScreenshotFrame({
  src,
  alt,
  title,
  hint,
  isPrivate = false,
  height = '195px',
}) {
  const [hasError, setHasError] = useState(false);
  const { t } = usePreferences();

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height,
        background: 'var(--surface-elevated)',
        borderBottom: '1px solid var(--surface-border)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt || title}
          onError={() => setHasError(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            gap: '8px',
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              border: '1px solid var(--surface-border-strong)',
              background: 'var(--surface-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--brand-red)',
            }}
          >
            {isPrivate ? <Lock size={17} /> : <ImageIcon size={17} />}
          </div>

          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.88rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
            }}
          >
            {title}
          </div>

          <div
            style={{
              fontSize: '0.74rem',
              color: 'var(--text-muted)',
              maxWidth: '280px',
              lineHeight: 1.4,
            }}
          >
            {isPrivate
              ? t('Sistema interno · Captura en ', 'Internal system · Screenshot in ')
              : t('Espacio listo para captura en ', 'Ready for screenshot in ')}
            <span style={{ color: 'var(--text-secondary)' }}>{hint}</span>
          </div>
        </div>
      )}
    </div>
  );
}
