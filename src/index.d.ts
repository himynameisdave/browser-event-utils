// eslint-disable-next-line @typescript-eslint/no-type-alias
export type EventType = Event & KeyboardEvent & {
  [index: string]: unknown;
  target?: EventTarget | HTMLInputElement;
};
export type EventHandler = (event: EventType) => void;
export type UserEventHandler = (fn: EventHandler) => EventHandler;
