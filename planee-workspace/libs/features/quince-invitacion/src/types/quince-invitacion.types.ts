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
}

export interface QuinceInvitationViewModel {
  eventInfo: QuinceEventInfo;
  countdown: QuinceCountdown;
  countdownLabel: string;
  dietaryOptions: string[];
  isMusicMuted: boolean;
  rsvpForm: QuinceRsvpForm;
  isRsvpConfirmed: boolean;
  messageDraft: string;
  isMessageSent: boolean;
  toggleMusic: () => void;
  updateFullName: (value: string) => void;
  increaseAdults: () => void;
  decreaseAdults: () => void;
  increaseMinors: () => void;
  decreaseMinors: () => void;
  updateAttendeesNotes: (value: string) => void;
  updateDietaryRestriction: (value: string) => void;
  toggleWillAttend: () => void;
  submitRsvp: () => void;
  updateMessageDraft: (value: string) => void;
  submitMessage: () => void;
}
