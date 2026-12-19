import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import logo from '../assets/logomicrosystems.png';
import { usePreferences } from '../context/PreferencesContext';

export default function Navbar({ onNavigateSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');
  const { isDark, toggleTheme, lang, setLang, t } = usePreferences();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'services', 'custom-dev', 'portfolio', 'nosotros', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { name: t('Inicio', 'Home'), href: '#hero' },
    { name: t('Servicios', 'Services'), href: '#services' },
    { name: t('Proyectos', 'Projects'), href: '#portfolio' },
    { name: t('Nosotros', 'About'), href: '#nosotros' },
    { name: t('Contacto', 'Contact'), href: '#contact' },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: scrolled ? 'var(--nav-bg-scrolled)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--surface-border)' : '1px solid transparent',
        transition: 'background-color 0.2s ease, border-color 0.2s ease, padding 0.2s ease',
        padding: scrolled ? '12px 0' : '18px 0',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        {/* Microsystems Brand */}
        <a
          href="#hero"
          onClick={() => onNavigateSection && onNavigateSection('#hero')}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}
        >
          <img
            src={logo}
            alt="Microsystems Logo"
            style={{ height: '38px', width: 'auto' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.35rem',
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                lineHeight: 1.1,
              }}
            >
              Micro Systems
            </span>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.2px',
              }}
            >
              {t('Desarrollo de Software & Producciones', 'Software Development & Systems')}
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="desktop-menu" style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => onNavigateSection && onNavigateSection(link.href)}
                style={{
                  color: isActive ? 'var(--brand-red)' : 'var(--text-secondary)',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 600 : 500,
                  transition: 'color 0.15s ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = isActive ? 'var(--brand-red)' : 'var(--text-primary)')}
                onMouseOut={(e) => (e.currentTarget.style.color = isActive ? 'var(--brand-red)' : 'var(--text-secondary)')}
              >
                {link.name}
              </a>
            );
          })}

          {/* Controles: Selector de idioma ES/EN + Modo Claro/Oscuro */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '4px' }}>
            <div
              role="group"
              aria-label={t('Selector de idioma', 'Language selector')}
              style={{
                display: 'inline-flex',
                height: '36px',
                border: '1px solid var(--surface-border-strong)',
                borderRadius: '999px',
                overflow: 'hidden',
                background: 'var(--surface-subtle)',
              }}
            >
              <button
                type="button"
                onClick={() => setLang('es')}
                style={{
                  padding: '5px 8px',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  background: lang === 'es' ? 'var(--brand-red)' : 'transparent',
                  color: lang === 'es' ? '#ffffff' : 'var(--text-secondary)',
                  transition: 'background 0.15s ease, color 0.15s ease',
                }}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                style={{
                  padding: '5px 8px',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  background: lang === 'en' ? 'var(--brand-red)' : 'transparent',
                  color: lang === 'en' ? '#ffffff' : 'var(--text-secondary)',
                  transition: 'background 0.15s ease, color 0.15s ease',
                }}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              title={isDark ? t('Cambiar a modo claro', 'Switch to light mode') : t('Cambiar a modo oscuro', 'Switch to dark mode')}
              aria-label={isDark ? t('Cambiar a modo claro', 'Switch to light mode') : t('Cambiar a modo oscuro', 'Switch to dark mode')}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                border: '1px solid var(--surface-border-strong)',
                background: 'var(--surface-subtle)',
                color: 'var(--text-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

        </div>

        {/* Mobile controls */}
        <div
          className="mobile-toggle"
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <button
            type="button"
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            style={{
              padding: '6px 9px',
              borderRadius: '6px',
              border: '1px solid var(--surface-border-strong)',
              background: 'var(--surface-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.75rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '6px',
              border: '1px solid var(--surface-border-strong)',
              background: 'var(--surface-subtle)',
              color: 'var(--text-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            style={{
              cursor: 'pointer',
              padding: '6px',
              background: 'var(--surface-subtle)',
              border: '1px solid var(--surface-border-strong)',
              borderRadius: '6px',
              color: 'var(--text-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          style={{
            background: 'var(--bg-color)',
            borderBottom: '1px solid var(--surface-border)',
          }}
        >
          <div className="container" style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setIsOpen(false);
                  if (onNavigateSection) onNavigateSection(link.href);
                }}
                style={{
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  fontWeight: 500,
                  padding: '8px 0',
                  borderBottom: '1px solid var(--surface-border)',
                }}
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              className="btn-primary"
              onClick={() => {
                setIsOpen(false);
                if (onNavigateSection) onNavigateSection('#contact');
              }}
              style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
            >
              <span>{t('Cotizar por WhatsApp', 'Request Quote via WhatsApp')}</span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
