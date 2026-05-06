import { motion } from 'motion/react';

import type {
  StudioFooterContactItem,
  StudioFooterContent,
} from '../../types/planee-studio-landing.types';

interface StudioFooterProps {
  footer: StudioFooterContent;
}

/**
 * Ícono de WhatsApp para el listado de contacto.
 * @returns SVG de burbuja de chat.
 */
function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M20.52 3.48A11.93 11.93 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.17 1.6 5.99L0 24l6.18-1.62A11.94 11.94 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.21-1.25-6.22-3.48-8.52zM12 22c-1.85 0-3.67-.5-5.25-1.44l-.38-.22-3.67.96.98-3.58-.24-.38A9.94 9.94 0 0 1 2 12C2 6.48 6.48 2 12 2c2.67 0 5.18 1.04 7.07 2.93A9.94 9.94 0 0 1 22 12c0 5.52-4.48 10-10 10zm5.44-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Ícono de Instagram para el listado de contacto.
 * @returns SVG de cámara de Instagram.
 */
function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

/**
 * Ícono de email/sobre para el listado de contacto.
 * @returns SVG de sobre de correo.
 */
function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M2 7l10 7 10-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Renderiza el ícono correspondiente a un item de contacto.
 * @param icon Identificador del ícono a mostrar.
 * @returns Componente SVG del ícono solicitado.
 */
function ContactIcon({ icon }: { icon: StudioFooterContactItem['icon'] }) {
  if (icon === 'whatsapp') return <WhatsAppIcon />;
  if (icon === 'instagram') return <InstagramIcon />;
  return <EmailIcon />;
}

/**
 * Footer rediseñado de Planeé Studio.
 * Incluye un bloque CTA pre-footer centrado y un pie multi-columna
 * con marca, taglines, columnas de servicios, eventos y contacto.
 * @param props Propiedades del footer.
 * @returns Sección footer completa con CTA banner y columnas de navegación.
 */
export function StudioFooter({ footer }: StudioFooterProps) {
  return (
    <footer className="bg-background">
      {/* ── Bloque CTA pre-footer ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="border-t border-studio-border px-5 py-16 text-center sm:px-8 lg:px-12"
      >
        <p className="text-h3 font-body font-bold tracking-tight text-foreground">
          {footer.ctaBanner.question}
        </p>
        <p className="mx-auto mt-3 max-w-sm text-body-fluid text-studio-fog">
          {footer.ctaBanner.description}
        </p>
        <motion.a
          href={footer.ctaBanner.ctaHref}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background transition-opacity hover:opacity-80"
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15 }}
        >
          {footer.ctaBanner.ctaLabel}
        </motion.a>
      </motion.div>

      {/* ── Columnas del footer ── */}
      <div className="border-t border-studio-border px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          {/* Marca + taglines */}
          <div className="mb-10">
            <div className="flex items-baseline gap-2">
              <span className="font-body text-2xl font-black leading-none tracking-tight text-foreground">
                Planeé
              </span>
              <span className="font-display text-2xl italic font-normal leading-none text-muted-foreground">
                Studio
              </span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{footer.tagline}</p>
          </div>

          {/* Grid de columnas */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
            {/* Servicios */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground">
                {footer.servicesColumn.label}
              </p>
              <ul className="mt-4 space-y-3">
                {footer.servicesColumn.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Eventos — con borde izquierdo de acento */}
            <div className="border-l-2 border-studio-border pl-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground">
                {footer.eventsColumn.label}
              </p>
              <ul className="mt-4 space-y-3">
                {footer.eventsColumn.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={footer.eventsColumn.cta.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-foreground transition-opacity hover:opacity-70"
                  >
                    {footer.eventsColumn.cta.label}
                  </a>
                </li>
              </ul>
            </div>

            {/* Contacto — con íconos */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground">
                {footer.contactColumn.label}
              </p>
              <ul className="mt-4 space-y-3">
                {footer.contactColumn.items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target={item.icon !== 'email' ? '_blank' : undefined}
                      rel={item.icon !== 'email' ? 'noreferrer' : undefined}
                      className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <ContactIcon icon={item.icon} />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Barra inferior */}
          <div className="mt-12 border-t border-studio-border pt-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">{footer.rights}</p>
              <p className="text-xs text-muted-foreground">{footer.location}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

