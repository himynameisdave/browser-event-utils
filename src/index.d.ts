export type EventType = Event & KeyboardEvent & { [index: string]: unknown }; // eslint-disable-line @typescript-eslint/no-type-alias
export type EventHandler = (event: EventType) => void;
export type UserEventHandler = (fn: EventHandler) => EventHandler;
export type CallableEventMethod = (() => void) | undefined;
