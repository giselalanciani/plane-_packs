export interface QuinceGalleryImage {
  url: string;
  alt: string;
}

export interface QuinceCountdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface QuinceRsvpForm {
  fullName: string;
  adults: number;
  minors: number;
  attendeesNotes: string;
  dietaryRestriction: string;
  willAttend: boolean;
}

export interface QuinceRsvpPayload {
  nombre: string;
  adultos: number;
  menores: number;
  nombres: string;
  restricciones: string;
}

export interface QuinceMessagePayload {
  nombre: string;
  mensaje: string;
}

export interface QuinceGuestMessage {
  id: string;
  nombre: string;
  mensaje: string;
  aprobado: boolean;
}

export interface QuinceEventInfo {
  celebrationLabel: string;
  honoreeName: string;
  eventDateIso: string;
  eventDateLabel: string;
  eventTimeLabel: string;
  heroMessage: string;
  heroSwipeLabel: string;
  venueName: string;
  venueAddress: string;
  dressCode: string;
  dressCodeMessage: string;
  dressCodeAccent: string;
  hashtag: string;
  mapEmbedUrl: string;
  mapExternalUrl: string;
  playlistUrl: string;
  musicUrl: string;
  galleryImages: QuinceGalleryImage[];
}

export interface QuinceInvitationService {
  getEventInfo(): QuinceEventInfo;
  submitRsvp(payload: QuinceRsvpPayload): Promise<void>;
  submitMessage(payload: QuinceMessagePayload): Promise<void>;
  getMessages(): Promise<QuinceGuestMessage[]>;
  approveMessage(id: string): Promise<void>;
}

export interface QuinceInvitationViewModel {
  eventInfo: QuinceEventInfo;
  countdown: QuinceCountdown;
  countdownLabel: string;
  dietaryOptions: string[];
  guestMessages: QuinceGuestMessage[];
  messageDraft: string;
  messageSignature: string;
  isMessageSubmitting: boolean;
  isMessageSent: boolean;
  isMusicMuted: boolean;
  rsvpForm: QuinceRsvpForm;
  isRsvpConfirmed: boolean;
  isRsvpSubmitting: boolean;
  rsvpError: string | null;
  toggleMusic: () => void;
  updateFullName: (value: string) => void;
  increaseAdults: () => void;
  decreaseAdults: () => void;
  increaseMinors: () => void;
  decreaseMinors: () => void;
  updateAttendeesNotes: (value: string) => void;
  updateDietaryRestriction: (value: string) => void;
  toggleWillAttend: () => void;
  submitRsvp: () => Promise<void>;
  updateMessageDraft: (value: string) => void;
  updateMessageSignature: (value: string) => void;
  submitMessage: () => Promise<void>;
}
