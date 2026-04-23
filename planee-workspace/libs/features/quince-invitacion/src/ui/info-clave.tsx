import { memo } from 'react';
import { CalendarDays, Clock3, MapPin } from 'lucide-react';

export interface InfoClaveProps {
    eventDateLabel: string;
    eventTimeLabel: string;
    venueName: string;
    venueAddress: string;
    onScrollUbicacion: () => void;
}

/**
 * Renderiza la sección de información clave del evento.
 * Muestra fecha, hora y lugar con acceso directo por scroll a la sección de ubicación.
 * @param props Datos de fecha, hora y sede junto con la acción para desplazarse.
 * @returns Tarjeta visual de información clave.
 */
function InfoClaveComponent({
    eventDateLabel,
    eventTimeLabel,
    venueName,
    venueAddress,
    onScrollUbicacion,
}: InfoClaveProps) {
    return (
        <section className="relative overflow-hidden rounded-[24px] border border-invitation-silver/30 p-5 shadow-[0_18px_55px_rgba(10,26,47,0.08)] backdrop-blur" style={{ backgroundImage: 'url(/fondo_cards_silk.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-invitation-silver/20 to-transparent" />

            <div className="relative">
                <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-invitation-nightSoft/65">
                    Información clave
                </p>
                <h2 className="text-center font-display text-[28px] font-medium text-invitation-night">
                    Detalles del evento
                </h2>

                <div className="mt-5 space-y-3">
                    <article className="flex items-start gap-3 rounded-2xl border border-invitation-silver/30 bg-white/75 px-4 py-4 shadow-[0_8px_24px_rgba(10,26,47,0.04)]">
                        <CalendarDays className="mt-0.5 h-5 w-5 text-invitation-nightSoft" aria-hidden="true" />
                        <div>
                            <p className="text-[12px] text-invitation-nightSoft">Fecha</p>
                            <p className="text-base font-semibold text-invitation-night">{eventDateLabel}</p>
                        </div>
                    </article>

                    <article className="flex items-start gap-3 rounded-2xl border border-invitation-silver/30 bg-white/75 px-4 py-4 shadow-[0_8px_24px_rgba(10,26,47,0.04)]">
                        <Clock3 className="mt-0.5 h-5 w-5 text-invitation-nightSoft" aria-hidden="true" />
                        <div>
                            <p className="text-[12px] text-invitation-nightSoft">Hora</p>
                            <p className="text-base font-semibold text-invitation-night">{eventTimeLabel}</p>
                        </div>
                    </article>

                    <article className="flex items-start gap-3 rounded-2xl border border-invitation-silver/30 bg-white/75 px-4 py-4 shadow-[0_8px_24px_rgba(10,26,47,0.04)]">
                        <MapPin className="mt-0.5 h-5 w-5 text-invitation-nightSoft" aria-hidden="true" />
                        <div>
                            <p className="text-[12px] text-invitation-nightSoft">Lugar</p>
                            <p className="mt-1 inline-flex rounded-full border border-invitation-silver/45 bg-white px-3 py-1 text-[15px] font-semibold text-invitation-night shadow-[0_4px_14px_rgba(10,26,47,0.08)]">
                                {venueName}
                            </p>




                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}

export const InfoClave = memo(InfoClaveComponent);
