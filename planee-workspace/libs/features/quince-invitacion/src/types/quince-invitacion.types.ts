export interface QuinceScheduleItem {
  hour: string;
  activity: string;
}

export interface QuinceEventInfo {
  honoreeName: string;
  eventDateIso: string;
  venueName: string;
  venueAddress: string;
  dressCode: string;
  hashtag: string;
  galleryUrl: string;
  schedule: QuinceScheduleItem[];
}

export interface QuinceInvitationService {
  getEventInfo(): QuinceEventInfo;
}

export interface QuinceInvitationViewModel {
  eventInfo: QuinceEventInfo;
  daysToEvent: number;
  countdownLabel: string;
}
