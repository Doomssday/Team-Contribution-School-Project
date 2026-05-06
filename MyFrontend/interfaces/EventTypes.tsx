export interface EventItem {
  id: number;
  roomId: number | null;
  title: string;
  description: string;
  dateTime: string;
  acces: string | null;
}

export type eventSelectionProp = {
  condition: boolean;
  events: EventItem[];
  onSelect: (event: EventItem | null) => void;
  selectedEvent: EventItem | null;
  noEventText: string;
  admin : boolean;
};

export type EventInputProp = {
  OnClose: () => void;
  Event: EventItem | null;
  domain: string;
};

export type eventInfoProp = {
  event: EventItem | null;
  attend: boolean;
  userId: number | undefined;
  domain: string;
  admin: boolean;
};