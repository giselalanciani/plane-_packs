import { memo } from 'react';
import { Medal, Sparkles, Star } from 'lucide-react';
import { GiLargeDress } from 'react-icons/gi';

/**
 * Renderiza la sección de código de vestimenta con detalles especiales.
 * Incluye recomendaciones de vestuario y un momento especial dedicado a Argentina.
 * @returns Componente visual de código de vestimenta con estética premium.
 */
function DressCodeSectionComponent() {
    return (
        <section
            className="relative overflow-hidden rounded-[32px] border border-white/10 bg-invitation-night px-5 py-20 text-invitation-white shadow-[0_30px_90px_rgba(6,14,28,0.45)] sm:px-8 lg:px-10"
            data-reveal
        >
            {/* Efectos visuales de fondo */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_38%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_32%,rgba(255,255,255,0.02))]" />
            <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:100%_36px]" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_68%)] blur-2xl" />

            <div className="relative mx-auto max-w-[390px] space-y-8 sm:max-w-[540px] lg:max-w-[760px]">
                {/* Encabezado */}
                <div className="text-center">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">
                        Vestuario
                    </p>
                    <h2 className="mt-3 font-display text-[28px] font-medium text-white sm:text-[32px]">
                        <span className="inline-flex items-center gap-2">
                            Dress Code
                            <Sparkles className="h-5 w-5 text-invitation-silver" aria-hidden="true" />
                        </span>
                    </h2>
                </div>

                {/* Tarjeta de código de vestimenta */}
                <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-8 backdrop-blur-sm sm:px-8 sm:py-10">
                    <div className="flex justify-center">
                        <span className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 text-invitation-silver">
                            <GiLargeDress className="h-5 w-5" aria-hidden="true" />
                        </span>
                    </div>
                    <p className="text-center font-display text-2xl font-semibold text-white sm:text-3xl">
                        Elegante
                    </p>
                    <p className="mt-4 text-center text-sm text-white/70 sm:text-base">
                        Se sugiere evitar tonos azul y plateado para mantener la armonía de la celebración
                    </p>

                </div>

                {/* Bloque especial de Argentina */}
                <div className="relative rounded-2xl border-2 border-blue-400/30 bg-gradient-to-br from-blue-500/10 via-transparent to-blue-400/5 px-6 py-8 backdrop-blur-sm sm:px-8 sm:py-10">
                    <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.15),transparent_50%)] pointer-events-none" />

                    <div className="relative space-y-3">
                        <p className="text-center font-display text-lg font-semibold text-white sm:text-xl">
                            <span className="inline-flex items-center gap-2">
                                Momento especial
                                <Star className="h-5 w-5 text-blue-200" aria-hidden="true" />
                            </span>
                        </p>
                        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-100/80">
                            <span className="inline-flex items-center gap-2">
                                Argentina
                                <Medal className="h-4 w-4" aria-hidden="true" />
                            </span>
                        </p>
                        <p className="text-center text-sm leading-relaxed text-white/80 sm:text-base">
                            En un momento de la noche vamos a compartir algo único.
                        </p>
                        <p className="text-center text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                            Si tenés camiseta de Argentina <span aria-label="Bandera de Argentina">🇦🇷</span>{' '}
                            <span className="font-semibold">traela.</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export const DressCodeSection = memo(DressCodeSectionComponent);
