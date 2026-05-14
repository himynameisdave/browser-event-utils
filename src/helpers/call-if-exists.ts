import {
  EventType,
  EventHandler,
} from '../index.d';


export type TCallIfExists = (method: string) => EventHandler;

/**
 *  Helper util which ensures that a given property actually exists, then calls it if it does
 *
 *  @param {string} method - the event method that you want to call
 *  @return {Function} event handler function
 */
const callIfExists: TCallIfExists = (method: string = ''): EventHandler => {
  return (event?: EventType): void => {
    const maybeMethod = event?.[method];
    if (typeof maybeMethod === 'function') {
      // Preserve the original receiver for methods that depend on `this`.
      maybeMethod.call(event);
    }
  };
};

export default callIfExists;
