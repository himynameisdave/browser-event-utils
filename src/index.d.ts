export type EventType = Event & KeyboardEvent & Record<string, unknown>;
export type EventHandler = (event?: EventType) => void;
export type UserEventHandler = (fn: EventHandler) => EventHandler;
