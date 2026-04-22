import { memo } from 'react';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';
import { motion } from 'motion/react';

import { QuinceInvitationViewModel } from '../types/quince-invitacion.types';

export interface QuinceInvitacionViewProps {
  viewModel: QuinceInvitationViewModel;
}

/**
 * Vista puramente presentacional de la landing de invitacion.
 * @param props Datos listos para renderizar.
 * @returns Landing visual de quince anos.
 */
function QuinceInvitacionViewComponent({
  viewModel,
}: QuinceInvitacionViewProps) {
  const { eventInfo, countdownLabel } = viewModel;

  return (
    <section className="relative overflow-hidden bg-invitation-night text-invitation-cream">
      <VisuallyHidden.Root>
        Landing de invitacion de quince anos para {eventInfo.honoreeName}.
      </VisuallyHidden.Root>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,theme(colors.invitation.rose/.25),transparent_58%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-4 py-14 sm:px-6 lg:px-8">
        <motion.p
          className="animate-shimmer text-center text-xs uppercase tracking-[0.45em] text-invitation-gold"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {countdownLabel}
        </motion.p>

        <motion.h1
          className="mt-6 text-center font-display text-6xl leading-none text-invitation-cream sm:text-7xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        >
          {eventInfo.honoreeName}
          <span className="ml-2 inline-block text-invitation-gold">15</span>
        </motion.h1>

        <motion.p
          className="mx-auto mt-5 max-w-2xl text-center text-lg text-invitation-cream/85"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        >
          Te esperamos para celebrar una noche magica llena de musica, amigos y
          momentos inolvidables.
        </motion.p>

        <motion.div
          className="mx-auto mt-10 grid w-full max-w-4xl gap-5 rounded-3xl border border-invitation-gold/25 bg-invitation-nightSoft/70 p-6 backdrop-blur sm:grid-cols-3"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
        >
          <article>
            <p className="text-xs uppercase tracking-[0.25em] text-invitation-gold">
              Lugar
            </p>
            <p className="mt-2 text-xl font-semibold">{eventInfo.venueName}</p>
            <p className="mt-1 text-sm text-invitation-cream/80">
              {eventInfo.venueAddress}
            </p>
          </article>

          <article>
            <p className="text-xs uppercase tracking-[0.25em] text-invitation-gold">
              Dress Code
            </p>
            <p className="mt-2 text-xl font-semibold">{eventInfo.dressCode}</p>
            <p className="mt-1 text-sm text-invitation-cream/80">
              Etiqueta sugerida para la noche.
            </p>
          </article>

          <article>
            <p className="text-xs uppercase tracking-[0.25em] text-invitation-gold">
              Hashtag
            </p>
            <p className="mt-2 text-xl font-semibold">{eventInfo.hashtag}</p>
            <p className="mt-1 text-sm text-invitation-cream/80">
              Compartinos tus fotos en redes.
            </p>
          </article>
        </motion.div>

        <ul className="mx-auto mt-8 grid w-full max-w-4xl gap-3 sm:grid-cols-2">
          {eventInfo.schedule.map((item, index) => (
            <motion.li
              key={`${item.hour}-${item.activity}`}
              className="rounded-2xl border border-invitation-rose/35 bg-invitation-plum/30 px-4 py-3"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.45 + index * 0.12,
                ease: 'easeOut',
              }}
            >
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-invitation-gold">
                {item.hour}
              </p>
              <p className="mt-1 text-base text-invitation-cream">
                {item.activity}
              </p>
            </motion.li>
          ))}
        </ul>

        <motion.div
          className="mx-auto mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: 'easeOut' }}
        >
          <a
            href={eventInfo.galleryUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full border border-invitation-gold bg-invitation-gold px-7 py-3 text-sm font-extrabold uppercase tracking-[0.18em] text-invitation-night transition hover:bg-transparent hover:text-invitation-gold"
          >
            Ver como llegar
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export const QuinceInvitacionView = memo(QuinceInvitacionViewComponent);
