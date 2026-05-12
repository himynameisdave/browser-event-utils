import {
  EventType,
  EventHandler,
} from '../index.d';


type EventMethod = (this: EventType) => void;

export type TCallIfExists = (method: string) => EventHandler;

const isEventMethod = (eventMethod: unknown): eventMethod is EventMethod => {
  return typeof eventMethod === 'function';
};

/**
 *  Helper util which ensures that a given property actually exists, then calls it if it does
 *
 *  @param {string} method - the event method that you want to call
 *  @return {Function} event handler function
 */
const callIfExists: TCallIfExists = (method: string = ''): EventHandler => {
  return (event?: EventType): void => {
    const eventMethod = event?.[method];

    if (event && isEventMethod(eventMethod)) {
      eventMethod.call(event);
    }
  };
};

export default callIfExists;
