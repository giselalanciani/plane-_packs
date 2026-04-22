import { memo, useCallback, useEffect, useRef } from 'react';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';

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
  const {
    eventInfo,
    countdown,
    countdownLabel,
    dietaryOptions,
    isMusicMuted,
    rsvpForm,
    isRsvpConfirmed,
    messageDraft,
    isMessageSent,
  } = viewModel;
  const revealContainerRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const autoplayAttemptedRef = useRef(false);

  useEffect(() => {
    const containerElement = revealContainerRef.current;

    if (!containerElement) {
      return;
    }

    const revealElements = Array.from(
      containerElement.querySelectorAll<HTMLElement>('[data-reveal]')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.remove('opacity-0', 'translate-y-6');
          entry.target.classList.add('opacity-100', 'translate-y-0');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const audioElement = audioRef.current;

    if (!audioElement) {
      return;
    }

    audioElement.preload = 'auto';
    audioElement.volume = 0.35;
    audioElement.muted = isMusicMuted;

    if (isMusicMuted) {
      audioElement.pause();
    }
  }, [isMusicMuted]);

  useEffect(() => {
    const audioElement = audioRef.current;

    if (!audioElement || isMusicMuted || autoplayAttemptedRef.current) {
      return;
    }

    autoplayAttemptedRef.current = true;

    const playPromise = audioElement.play();

    if (playPromise && typeof playPromise.catch === 'function') {
      void playPromise.catch(() => {
        audioElement.muted = true;
        viewModel.toggleMusic();
      });
    }
  }, [isMusicMuted, viewModel]);

  const handleMusicToggle = useCallback(async () => {
    const audioElement = audioRef.current;

    if (!audioElement) {
      viewModel.toggleMusic();
      return;
    }

    if (isMusicMuted) {
      audioElement.muted = false;

      try {
        await audioElement.play();
        viewModel.toggleMusic();
      } catch {
        audioElement.muted = true;
      }

      return;
    }

    audioElement.pause();
    audioElement.muted = true;
    viewModel.toggleMusic();
  }, [isMusicMuted, viewModel]);

  const revealClassName =
    'opacity-0 translate-y-6 transition-all duration-700 ease-out';
  const heroRevealClassName = 'opacity-0 translate-y-4 animate-fade-slide-in';
  const sectionFrameClassName =
    'relative snap-start px-5 py-20 sm:py-24';
  const modernCardClassName =
    'rounded-[24px] border border-invitation-silver/30 bg-gradient-to-br from-white via-invitation-mist to-white shadow-[0_18px_55px_rgba(10,26,47,0.08)] backdrop-blur';
  const sectionEyebrowClassName =
    'mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-invitation-nightSoft/70';

  return (
    <div
      ref={revealContainerRef}
      className="snap-y snap-mandatory bg-invitation-mist text-invitation-night"
    >
      <VisuallyHidden.Root>
        Landing de invitacion de quince anos para {eventInfo.honoreeName}.
      </VisuallyHidden.Root>

      <audio
        ref={audioRef}
        src={eventInfo.musicUrl}
        loop
        autoPlay
        playsInline
        muted={isMusicMuted}
      />

      <button
        type="button"
        onClick={() => {
          void handleMusicToggle();
        }}
        className="fixed right-5 top-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-invitation-silver/80 bg-invitation-night/88 text-invitation-silver/90 shadow-[0_10px_30px_rgba(10,26,47,0.22)] transition-transform duration-200 hover:scale-[1.08] active:scale-95"
        aria-label={
          isMusicMuted
            ? 'Activar musica de fondo'
            : 'Silenciar musica de fondo'
        }
      >
        {isMusicMuted ? (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M8 6.75L17 12L8 17.25V6.75Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M8.5 6V18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M15.5 6V18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        )}
        <span className="pointer-events-none absolute -left-5 top-1/2 hidden -translate-y-1/2 items-end gap-1 sm:flex">
          <span
            className={`w-1 rounded-full bg-invitation-white transition-opacity ${
              isMusicMuted ? 'h-1 opacity-0' : 'animate-wave opacity-90'
            }`}
          />
          <span
            className={`w-1 rounded-full bg-invitation-white transition-opacity [animation-delay:180ms] ${
              isMusicMuted ? 'h-2 opacity-0' : 'animate-wave opacity-90'
            }`}
          />
          <span
            className={`w-1 rounded-full bg-invitation-white transition-opacity [animation-delay:320ms] ${
              isMusicMuted ? 'h-1 opacity-0' : 'animate-wave opacity-90'
            }`}
          />
        </span>
      </button>

      <section className="relative snap-start overflow-hidden rounded-b-[2rem] bg-invitation-night text-invitation-white">
        <img
          src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1400&q=80"
          alt="Retrato editorial para portada de invitacion"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-invitation-night/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-invitation-night/10 via-invitation-night/28 to-invitation-night/65" />

        <div className="relative mx-auto flex min-h-[844px] w-full max-w-[390px] flex-col justify-center px-6 text-center sm:max-w-[540px] lg:max-w-[1100px] lg:px-10">
          <div className="mx-auto max-w-[300px] lg:max-w-[420px]">
            <p className={`${heroRevealClassName} text-[18px] uppercase tracking-[0.1em] text-invitation-white/95`}>
              {eventInfo.celebrationLabel}
            </p>
            <h1
              className={`${heroRevealClassName} [animation-delay:150ms] mt-1 font-display text-[52px] leading-[1.1] tracking-[0.01em] lg:text-[68px]`}
            >
              {eventInfo.honoreeName}
            </h1>
            <p
              className={`${heroRevealClassName} [animation-delay:300ms] mt-3 text-base font-medium text-invitation-white/90`}
            >
              {eventInfo.eventDateLabel}
            </p>
            <p
              className={`${heroRevealClassName} [animation-delay:450ms] mt-8 text-[19px] leading-[1.45] text-invitation-white/95`}
            >
              Te invito a compartir una noche inolvidable <span aria-hidden="true">✨</span>
            </p>
          </div>

          <div
            className={`${heroRevealClassName} [animation-delay:600ms] absolute bottom-8 left-0 right-0 px-6 text-center`}
          >
            <p className="animate-swipe-hint text-[13px] text-invitation-white/70">
              Deslizá para descubrir los detalles
            </p>
            <svg
              className="mx-auto mt-2 h-5 w-5 animate-chevron-bounce"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M6 9L12 15L18 9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </section>

      <section className={`${sectionFrameClassName} ${revealClassName}`} data-reveal>
        <div className="mx-auto w-full max-w-[390px] sm:max-w-[540px] lg:max-w-[1100px]">
          <p className={sectionEyebrowClassName}>Cuenta regresiva</p>
          <h2 className="text-center font-display text-[28px] font-medium text-invitation-night">
            {countdownLabel}...
          </h2>
          <div className="mx-auto mt-8 grid h-[160px] max-w-[340px] grid-cols-4 gap-3 sm:max-w-[390px]">
            {[
              { label: 'Días', value: countdown.days },
              { label: 'Horas', value: countdown.hours },
              { label: 'Min', value: countdown.minutes },
              { label: 'Seg', value: countdown.seconds },
            ].map((item) => (
              <article
                key={item.label}
                className="flex h-full flex-col items-center justify-center rounded-[22px] border border-invitation-silver/20 bg-gradient-to-br from-invitation-night to-invitation-nightSoft px-2 text-invitation-white shadow-[0_14px_34px_rgba(10,26,47,0.2)]"
              >
                <p className="text-[32px] font-semibold leading-none">
                  {item.value.toString().padStart(2, '0')}
                </p>
                <p className="mt-2 text-[12px] text-invitation-white/70">{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`relative snap-start px-5 pb-20 ${revealClassName}`} data-reveal>
        <div className="mx-auto max-w-[390px] text-center sm:max-w-[540px] lg:max-w-[1100px]">
          <div className="mx-auto mb-8 h-px w-16 bg-gradient-to-r from-transparent via-invitation-silver to-transparent" />
          <p className="mx-auto max-w-[300px] text-[20px] leading-[1.4] text-invitation-night lg:max-w-[700px]">
            Hay momentos que se sueñan toda la vida...
            <br />
            y hoy comienza uno de ellos.
          </p>
          <p className="mx-auto mt-6 max-w-[300px] text-base leading-[1.5] text-invitation-nightSoft lg:max-w-[700px]">
            Me encantaría que formes parte de esta noche tan especial.
          </p>
        </div>
      </section>

      <section className={`relative snap-start px-5 pb-20 ${revealClassName}`} data-reveal>
        <div className="mx-auto max-w-[390px] sm:max-w-[540px] lg:grid lg:max-w-[1100px] lg:grid-cols-2 lg:gap-8">
          <article className={`${modernCardClassName} relative overflow-hidden p-5`}>
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-invitation-silver/20 to-transparent" />
            <div className="relative">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-invitation-nightSoft/65">
                Información clave
              </p>
            <h2 className="text-center font-display text-[28px] font-medium text-invitation-night">
              Detalles del evento
            </h2>

            <div className="mt-5 space-y-3">
              {[
                { label: 'Fecha', value: eventInfo.eventDateLabel },
                { label: 'Hora', value: eventInfo.eventTimeLabel },
                { label: 'Lugar', value: eventInfo.venueName },
              ].map((detail) => (
                <article
                  key={detail.label}
                  className="rounded-2xl border border-invitation-silver/30 bg-white/75 px-4 py-4 shadow-[0_8px_24px_rgba(10,26,47,0.04)]"
                >
                  <p className="text-sm font-medium text-invitation-nightSoft">
                    {detail.label}:
                  </p>
                  <p className="mt-1 text-base font-semibold text-invitation-night">
                    {detail.value}
                  </p>
                </article>
              ))}
            </div>

            <a
              href={eventInfo.mapExternalUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-xl bg-invitation-night text-base font-semibold text-invitation-white transition-transform duration-200 hover:scale-105 hover:shadow-lg active:scale-95"
            >
              Ver ubicación
            </a>
            </div>
          </article>

          <article className="relative mt-8 overflow-hidden rounded-[24px] border border-invitation-silver/15 bg-gradient-to-br from-invitation-night via-invitation-nightSoft to-invitation-night px-6 py-10 text-center text-invitation-white shadow-[0_18px_50px_rgba(10,26,47,0.18)] lg:mt-0">
            <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-invitation-silver/10 blur-2xl" />
            <h2 className="font-display text-[28px] font-medium">Dress Code</h2>
            <p className="mx-auto mt-4 inline-flex rounded-full border border-invitation-silver/60 px-4 py-2 text-base font-medium">
              {eventInfo.dressCode}
            </p>
            <p className="mt-5 text-base leading-[1.5] text-invitation-white/85">
              Se sugiere respetar una estética acorde a la ocasión.
            </p>
          </article>
        </div>
      </section>

      <section className={`relative snap-start px-5 pb-20 ${revealClassName}`} data-reveal>
        <div className="mx-auto max-w-[390px] sm:max-w-[540px] lg:max-w-[1100px]">
          <p className={sectionEyebrowClassName}>Ubicación</p>
          <h2 className="text-center font-display text-[28px] font-medium text-invitation-night">
            ¿Cómo llegar?
          </h2>
          <p className="mt-5 text-center text-base text-invitation-nightSoft">
            El evento se realizará en:
          </p>
          <p className="mt-1 text-center text-xl font-semibold text-invitation-night">
            {eventInfo.venueName}
          </p>
          <p className="mt-1 text-center text-base text-invitation-nightSoft">
            {eventInfo.venueAddress}, Mar del Plata, Argentina
          </p>

          <div className="mt-5 overflow-hidden rounded-[24px] border border-invitation-silver/30 bg-white shadow-[0_18px_50px_rgba(10,26,47,0.08)]">
            <iframe
              src={eventInfo.mapEmbedUrl}
              title="Mapa del evento"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[180px] w-full"
            />
          </div>

          <a
            href={eventInfo.mapExternalUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-xl bg-invitation-night text-base font-semibold text-invitation-white transition-transform duration-200 hover:scale-105 hover:shadow-lg active:scale-95"
          >
            Abrir en Google Maps
          </a>
        </div>
      </section>

      <section className={`relative snap-start px-5 pb-20 ${revealClassName}`} data-reveal>
        <div className="mx-auto max-w-[390px] sm:max-w-[540px] lg:max-w-[1100px]">
          <p className={sectionEyebrowClassName}>Galería</p>
          <h2 className="text-center font-display text-[28px] font-medium text-invitation-night">
            Un momento especial <span aria-hidden="true">✨</span>
          </h2>

          <div className="mt-5 grid gap-2 lg:grid-cols-3">
            <img
              src={eventInfo.galleryImages[0]?.url}
              alt={eventInfo.galleryImages[0]?.alt}
              className="h-[240px] w-full rounded-[24px] object-cover shadow-[0_18px_50px_rgba(10,26,47,0.08)] lg:col-span-2 lg:h-[320px]"
            />
            <img
              src={eventInfo.galleryImages[1]?.url}
              alt={eventInfo.galleryImages[1]?.alt}
              className="h-[140px] w-full rounded-[24px] object-cover shadow-[0_18px_50px_rgba(10,26,47,0.08)] lg:h-[320px]"
            />
          </div>
        </div>
      </section>

      <section className={`relative snap-start px-5 pb-20 ${revealClassName}`} data-reveal>
        <div className="mx-auto max-w-[390px] sm:max-w-[540px] lg:grid lg:max-w-[1100px] lg:grid-cols-2 lg:gap-8">
          <article className={`${modernCardClassName} p-5`}>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-invitation-nightSoft/65">
              RSVP
            </p>
            <h2 className="text-center font-display text-[28px] font-medium text-invitation-night">
              Confirmar asistencia
            </h2>

            <form
              className="mt-5 space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                viewModel.submitRsvp();
              }}
            >
              <div>
                <label htmlFor="full-name" className="text-sm font-medium text-invitation-nightSoft">
                  Nombre y apellido
                </label>
                <input
                  id="full-name"
                  value={rsvpForm.fullName}
                  onChange={(event) => viewModel.updateFullName(event.target.value)}
                  placeholder="Tu nombre completo"
                  className="mt-2 h-12 w-full rounded-xl border border-invitation-stroke bg-invitation-white px-3 text-base outline-none focus:border-invitation-nightSoft"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-invitation-nightSoft">
                  Cantidad de asistentes
                </p>

                <div className="mt-2 space-y-3">
                  <div className="flex h-12 items-center justify-between rounded-xl border border-invitation-silver/30 bg-white/75 px-3 shadow-[0_6px_18px_rgba(10,26,47,0.03)]">
                    <p className="text-base">Adultos</p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={viewModel.decreaseAdults}
                        className="h-8 w-8 rounded-lg border border-invitation-silver text-lg transition-transform duration-100 active:scale-90"
                        aria-label="Disminuir adultos"
                      >
                        -
                      </button>
                      <p className="w-6 text-center text-base">{rsvpForm.adults}</p>
                      <button
                        type="button"
                        onClick={viewModel.increaseAdults}
                        className="h-8 w-8 rounded-lg border border-invitation-silver text-lg transition-transform duration-100 active:scale-90"
                        aria-label="Aumentar adultos"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex h-12 items-center justify-between rounded-xl border border-invitation-silver/30 bg-white/75 px-3 shadow-[0_6px_18px_rgba(10,26,47,0.03)]">
                    <p className="text-base">Menores</p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={viewModel.decreaseMinors}
                        className="h-8 w-8 rounded-lg border border-invitation-silver text-lg transition-transform duration-100 active:scale-90"
                        aria-label="Disminuir menores"
                      >
                        -
                      </button>
                      <p className="w-6 text-center text-base">{rsvpForm.minors}</p>
                      <button
                        type="button"
                        onClick={viewModel.increaseMinors}
                        className="h-8 w-8 rounded-lg border border-invitation-silver text-lg transition-transform duration-100 active:scale-90"
                        aria-label="Aumentar menores"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="attendees-notes"
                  className="text-sm font-medium text-invitation-nightSoft"
                >
                  Indicar nombres de los asistentes
                </label>
                <textarea
                  id="attendees-notes"
                  value={rsvpForm.attendeesNotes}
                  onChange={(event) => viewModel.updateAttendeesNotes(event.target.value)}
                  placeholder="Nombres de todos los asistentes"
                  className="mt-2 h-[100px] w-full rounded-xl border border-invitation-stroke px-3 py-3 text-base outline-none focus:border-invitation-nightSoft"
                />
              </div>

              <div>
                <label
                  htmlFor="dietary-restriction"
                  className="text-sm font-medium text-invitation-nightSoft"
                >
                  ¿Alguna restricción alimentaria? (opcional)
                </label>
                <select
                  id="dietary-restriction"
                  value={rsvpForm.dietaryRestriction}
                  onChange={(event) =>
                    viewModel.updateDietaryRestriction(event.target.value)
                  }
                  className="mt-2 h-12 w-full rounded-xl border border-invitation-stroke px-3 text-base outline-none focus:border-invitation-nightSoft"
                >
                  {dietaryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center gap-2 text-sm text-invitation-nightSoft">
                <input
                  type="checkbox"
                  checked={!rsvpForm.willAttend}
                  onChange={viewModel.toggleWillAttend}
                  className="h-4 w-4 rounded border-invitation-silver"
                />
                En caso de no poder asistir, no asistiré
              </label>

              <button
                type="submit"
                className="inline-flex h-[52px] w-full items-center justify-center rounded-[14px] bg-invitation-night text-base font-semibold text-invitation-white shadow-[0_8px_24px_rgba(10,26,47,0.18)] transition-transform duration-200 hover:scale-105 hover:shadow-lg active:scale-95"
              >
                Confirmar asistencia
              </button>

              <p
                className={`rounded-xl bg-invitation-success px-3 py-2 text-center text-sm text-invitation-night transition-all duration-500 ${
                  isRsvpConfirmed
                    ? 'scale-100 opacity-100'
                    : 'pointer-events-none scale-95 opacity-0'
                }`}
                role="status"
              >
                Confirmación enviada correctamente.
              </p>
            </form>
          </article>

          <div className="mt-8 space-y-6 lg:mt-0">
            <article className="relative overflow-hidden rounded-[24px] border border-invitation-silver/30 bg-gradient-to-br from-invitation-mist to-white p-5 text-center shadow-[0_18px_50px_rgba(10,26,47,0.06)]">
              <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-invitation-silver/20 to-transparent" />
              <h2 className="font-display text-[28px] font-medium text-invitation-night">
                Sumate a la celebración <span aria-hidden="true">🎉</span>
              </h2>
              <p className="mt-3 text-base text-invitation-nightSoft">
                Podés sugerir tu canción favorita para la fiesta
              </p>
              <a
                href={eventInfo.playlistUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex h-12 items-center justify-center rounded-xl border border-invitation-silver px-6 text-base font-semibold text-invitation-night transition-transform duration-200 hover:scale-105 hover:shadow-lg active:scale-95"
              >
                Ir a playlist
              </a>
            </article>

            <article className={`${modernCardClassName} p-5`}>
              <h2 className="text-center font-display text-[28px] font-medium text-invitation-night">
                Dejá tu mensaje <span aria-hidden="true">✨</span>
              </h2>
              <p className="mt-3 text-center text-base text-invitation-nightSoft">
                Será un lindo recuerdo para este día especial
              </p>

              <form
                className="mt-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  viewModel.submitMessage();
                }}
              >
                <textarea
                  value={messageDraft}
                  onChange={(event) =>
                    viewModel.updateMessageDraft(event.target.value)
                  }
                  placeholder="Escribí tu mensaje aquí..."
                  className="h-[100px] w-full rounded-xl border border-invitation-stroke px-3 py-3 text-base outline-none focus:border-invitation-nightSoft"
                />
                <button
                  type="submit"
                  className="mt-4 inline-flex h-[52px] w-full items-center justify-center rounded-[14px] bg-invitation-night text-base font-semibold text-invitation-white transition-transform duration-200 hover:scale-105 hover:shadow-lg active:scale-95"
                >
                  Enviar mensaje
                </button>
                <p
                  className={`mt-3 rounded-xl bg-invitation-success px-3 py-2 text-center text-sm text-invitation-night transition-all duration-500 ${
                    isMessageSent
                      ? 'scale-100 opacity-100'
                      : 'pointer-events-none scale-95 opacity-0'
                  }`}
                  role="status"
                >
                  Mensaje enviado.
                </p>
              </form>
            </article>
          </div>
        </div>
      </section>

      <footer
        className={`snap-start bg-invitation-night px-5 py-12 text-center text-invitation-white ${revealClassName}`}
        data-reveal
      >
        <div className="mx-auto max-w-[390px] space-y-2 sm:max-w-[540px] lg:max-w-[1100px]">
          <p className="text-sm text-invitation-white/70">
            Te espero para compartir una noche inolvidable
          </p>
          <p className="font-display text-[40px] leading-[1.1]">Fran</p>
          <p className="text-sm text-invitation-white/70">#Mis15Fran</p>
        </div>
      </footer>
    </div>
  );
}

export const QuinceInvitacionView = memo(QuinceInvitacionViewComponent);
