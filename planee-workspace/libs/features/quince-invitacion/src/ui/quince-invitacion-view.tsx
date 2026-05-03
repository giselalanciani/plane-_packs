import { memo, useCallback, useEffect, useRef, useState } from 'react';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';
import { motion } from 'motion/react';
import { Image, Music, Sparkles, Volume2, VolumeX } from 'lucide-react';

import { QuinceInvitationViewModel } from '../types/quince-invitacion.types';
import { DressCodeSection } from './dress-code-section';
import { InfoClave } from './info-clave';
import { MessageEditorialSection } from './message-editorial-section';
import { RsvpForm } from './rsvp-form';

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
        guestMessages,
        messageDraft,
        messageSignature,
        isMessageSubmitting,
        isMessageSent,
        isMusicMuted,
        rsvpForm,
        isRsvpConfirmed,
        isRsvpSubmitting,
        rsvpError,
    } = viewModel;
    const revealContainerRef = useRef<HTMLDivElement | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);
    const hasStartedRef = useRef(false);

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

    // Preparar el audio al montar: preload, volumen, en silencio
    useEffect(() => {
        const audioElement = audioRef.current;

        if (!audioElement) {
            return;
        }

        audioElement.preload = 'auto';
        audioElement.volume = 0.35;
        audioElement.muted = true;
    }, []);

    // Sincronizar estado visual con el estado real del elemento de audio
    useEffect(() => {
        const audioElement = audioRef.current;

        if (!audioElement) {
            return;
        }

        const sync = () => {
            setIsAudioPlaying(!audioElement.paused && !audioElement.ended && !audioElement.muted);
        };

        audioElement.addEventListener('play', sync);
        audioElement.addEventListener('playing', sync);
        audioElement.addEventListener('pause', sync);
        audioElement.addEventListener('ended', sync);
        audioElement.addEventListener('volumechange', sync);

        return () => {
            audioElement.removeEventListener('play', sync);
            audioElement.removeEventListener('playing', sync);
            audioElement.removeEventListener('pause', sync);
            audioElement.removeEventListener('ended', sync);
            audioElement.removeEventListener('volumechange', sync);
        };
    }, []);

    // Arrancar música ante la primera interacción del usuario (tap, click o scroll)
    useEffect(() => {
        const startAudio = () => {
            if (hasStartedRef.current) {
                return;
            }

            const audioElement = audioRef.current;

            if (!audioElement) {
                return;
            }

            hasStartedRef.current = true;
            audioElement.muted = false;

            void audioElement.play().then(() => {
                viewModel.toggleMusic();
            }).catch(() => {
                // El navegador bloqueó la reproducción; volvemos al estado inicial
                audioElement.muted = true;
                hasStartedRef.current = false;
            });
        };

        // pointerdown cubre tap en mobile y click en desktop antes del scroll
        // touchstart cubre casos donde pointer events no están disponibles
        // scroll en window y en el contenedor (snap-y snap-mandatory usa el contenedor)
        const containerElement = revealContainerRef.current;

        document.addEventListener('pointerdown', startAudio, { passive: true, once: true });
        document.addEventListener('touchstart', startAudio, { passive: true, once: true });
        window.addEventListener('scroll', startAudio, { passive: true, once: true });
        containerElement?.addEventListener('scroll', startAudio, { passive: true, once: true });

        return () => {
            document.removeEventListener('pointerdown', startAudio);
            document.removeEventListener('touchstart', startAudio);
            window.removeEventListener('scroll', startAudio);
            containerElement?.removeEventListener('scroll', startAudio);
        };
    }, [viewModel]);

    // Pausar cuando la página queda en segundo plano o se cierra
    useEffect(() => {
        const handleVisibilityChange = () => {
            const audioElement = audioRef.current;

            if (!audioElement) {
                return;
            }

            if (document.hidden) {
                audioElement.pause();
            } else if (!isMusicMuted && hasStartedRef.current) {
                void audioElement.play().catch(() => undefined);
            }
        };

        const handlePageHide = () => {
            audioRef.current?.pause();
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        window.addEventListener('pagehide', handlePageHide);

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('pagehide', handlePageHide);
        };
    }, [isMusicMuted]);

    const handleMusicToggle = useCallback(async () => {
        const audioElement = audioRef.current;

        if (!audioElement) {
            viewModel.toggleMusic();
            return;
        }

        if (isMusicMuted) {
            hasStartedRef.current = true;
            audioElement.muted = false;

            try {
                await audioElement.play();
                viewModel.toggleMusic();
            } catch {
                audioElement.muted = true;
            }

            return;
        }

        audioElement.muted = true;
        audioElement.pause();
        viewModel.toggleMusic();
    }, [isMusicMuted, viewModel]);

    const handleScrollUbicacion = useCallback(() => {
        document.getElementById('ubicacion')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    }, []);

    const revealClassName =
        'opacity-0 translate-y-6 transition-all duration-700 ease-out';
    const heroRevealClassName = 'opacity-0 translate-y-4 animate-fade-slide-in';
    const sectionFrameClassName =
        'relative snap-start px-5 py-20 sm:py-24';
    const isPlaying = !isMusicMuted && isAudioPlaying;
    const modernCardClassName =
        'rounded-[24px] border border-invitation-silver/30 shadow-[0_18px_55px_rgba(10,26,47,0.08)] backdrop-blur';
    const silkStyle = { backgroundImage: 'url(/fondo_cards_silk.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' } as const;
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

            <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                    void handleMusicToggle();
                }}
                className="fixed right-6 top-6 z-50 flex items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-invitation-night to-invitation-nightSoft p-4 text-invitation-silver shadow-2xl backdrop-blur-md transition-all hover:shadow-[0_0_30px_rgba(192,192,192,0.5)]"
                aria-label={isPlaying ? 'Pausar musica' : 'Reproducir musica'}
            >
                {isPlaying && (
                    <>
                        <motion.div
                            className="pointer-events-none absolute inset-0 rounded-full bg-invitation-silver/20"
                            animate={{
                                scale: [1, 1.5],
                                opacity: [0.5, 0],
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                            }}
                        />
                        <motion.div
                            className="pointer-events-none absolute inset-0 rounded-full bg-invitation-silver/20"
                            animate={{
                                scale: [1, 1.5],
                                opacity: [0.5, 0],
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: 0.75,
                            }}
                        />
                    </>
                )}

                <motion.div
                    className="relative z-[1]"
                    animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                    transition={{
                        duration: 3,
                        repeat: isPlaying ? Infinity : 0,
                        ease: 'linear',
                    }}
                >
                    <Music className="h-6 w-6 text-invitation-silver" />
                </motion.div>

                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                        scale: isPlaying ? 1 : 0,
                        opacity: isPlaying ? 1 : 0,
                    }}
                    className="absolute -bottom-1 -right-1 z-[2] rounded-full bg-green-500 p-1 text-white"
                >
                    <Volume2 className="h-3 w-3" />
                </motion.div>

                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                        scale: isPlaying ? 0 : 1,
                        opacity: isPlaying ? 0 : 1,
                    }}
                    className="absolute -bottom-1 -right-1 z-[2] rounded-full bg-red-500 p-1 text-white"
                >
                    <VolumeX className="h-3 w-3" />
                </motion.div>
            </motion.button>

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
                            <span className="inline-flex items-center gap-2">
                                Te invito a compartir una noche inolvidable
                                <Sparkles className="h-4 w-4 text-invitation-silver" aria-hidden="true" />
                            </span>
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
                <div className="mx-auto max-w-[390px] sm:max-w-[540px] lg:max-w-[1100px]">
                    <InfoClave
                        eventDateLabel={eventInfo.eventDateLabel}
                        eventTimeLabel={eventInfo.eventTimeLabel}
                        venueName={eventInfo.venueName}
                        venueAddress={eventInfo.venueAddress}
                        onScrollUbicacion={handleScrollUbicacion}
                    />
                </div>
            </section>

            <section className={`relative snap-start px-5 pb-20 ${revealClassName}`} data-reveal>
                <div className="mx-auto max-w-[390px] sm:max-w-[540px] lg:max-w-[1100px]">
                    <DressCodeSection />
                </div>
            </section>

            <section className={`relative snap-start px-5 pb-20 ${revealClassName}`} data-reveal>
                <div
                    id="ubicacion"
                    className="mx-auto max-w-[390px] sm:max-w-[540px] lg:max-w-[1100px]"
                >
                    <div className="rounded-[28px] border border-invitation-silver/35 p-5 shadow-[0_20px_50px_rgba(10,26,47,0.08)] sm:p-8" style={silkStyle}>
                        <p className={sectionEyebrowClassName}>Ubicación</p>
                        <h2 className="text-center font-display text-[28px] font-medium text-invitation-night">
                            ¿Cómo llegar?
                        </h2>

                        <div className="mt-3 flex justify-center">
                            <div className="inline-flex max-w-full items-center justify-center rounded-full border border-invitation-silver/45 bg-white px-5 py-2 shadow-[0_10px_28px_rgba(10,26,47,0.12)]">
                                <p className="truncate text-center font-display text-[24px] font-semibold tracking-[0.01em] text-invitation-night sm:text-[28px]">
                                    {eventInfo.venueName}
                                </p>
                            </div>
                        </div>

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
                </div>
            </section>

            <section className={`relative snap-start px-5 pb-20 ${revealClassName}`} data-reveal>
                <div className="mx-auto max-w-[390px] sm:max-w-[540px] lg:max-w-[1100px]">
                    <div className="rounded-[28px] border border-invitation-nightSoft/15 bg-gradient-to-br from-invitation-night/5 via-invitation-mist to-invitation-night/10 p-5 shadow-[0_14px_34px_rgba(10,26,47,0.06)] sm:p-8">
                        <p className={sectionEyebrowClassName}>Galería</p>
                        <h2 className="text-center font-display text-[28px] font-medium text-invitation-night">
                            <span className="inline-flex items-center gap-2">
                                Un momento especial
                                <Image className="h-5 w-5 text-invitation-nightSoft" aria-hidden="true" />
                            </span>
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
                </div>
            </section>

            <section className={`relative snap-start px-5 pb-20 ${revealClassName}`} data-reveal>
                <div className="mx-auto max-w-[390px] sm:max-w-[540px] lg:grid lg:max-w-[1100px] lg:grid-cols-2 lg:gap-8">
                    <article className={`${modernCardClassName} p-5`} style={silkStyle}>
                        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-invitation-nightSoft/65">
                            RSVP
                        </p>
                        <h2 className="text-center font-display text-[28px] font-medium text-invitation-night">
                            Confirmar asistencia
                        </h2>

                        <RsvpForm
                            dietaryOptions={dietaryOptions}
                            rsvpForm={rsvpForm}
                            isRsvpConfirmed={isRsvpConfirmed}
                            isRsvpSubmitting={isRsvpSubmitting}
                            rsvpError={rsvpError}
                            onSubmit={viewModel.submitRsvp}
                            onFullNameChange={viewModel.updateFullName}
                            onIncreaseAdults={viewModel.increaseAdults}
                            onDecreaseAdults={viewModel.decreaseAdults}
                            onIncreaseMinors={viewModel.increaseMinors}
                            onDecreaseMinors={viewModel.decreaseMinors}
                            onAttendeesNotesChange={viewModel.updateAttendeesNotes}
                            onDietaryRestrictionChange={viewModel.updateDietaryRestriction}
                            onToggleWillAttend={viewModel.toggleWillAttend}
                        />
                    </article>

                    <div className="mt-8 space-y-6 lg:mt-0">
                        <MessageEditorialSection
                            honoreeName={eventInfo.honoreeName}
                            guestMessages={guestMessages}
                            messageDraft={messageDraft}
                            messageSignature={messageSignature}
                            isMessageSubmitting={isMessageSubmitting}
                            isMessageSent={isMessageSent}
                            onMessageDraftChange={viewModel.updateMessageDraft}
                            onMessageSignatureChange={viewModel.updateMessageSignature}
                            onSubmit={viewModel.submitMessage}
                        />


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
                    <p className="text-base tracking-[1px] text-invitation-white/70">#Mis15Fran</p>

                    <div className="mt-6 mb-6 text-center">
                        <a
                            href="https://planee-studio.web.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-block text-[14px] tracking-[0.5px] text-invitation-white/85 underline decoration-invitation-white/80 underline-offset-4 decoration-[1.5px] transition-colors duration-200 hover:text-invitation-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invitation-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-invitation-night"
                        >
                            Diseño por Planeé Studio
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export const QuinceInvitacionView = memo(QuinceInvitacionViewComponent);
