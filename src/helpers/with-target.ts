import noop from './noop';
import { EventType, EventHandler } from '../index.d';


export type TEventTarget =
  | (EventTarget & Partial<HTMLInputElement>)
  | null
  | undefined;
export type TWithTargetHandler = (target: TEventTarget, event?: EventType) => void;
export type TWithTarget = (fn: TWithTargetHandler) => EventHandler;

/**
 * Calls a fn with event.target (if it exists)
 *
 * @param fn Function which will be called with event.target (if it exists)
 */
const withTarget: TWithTarget = (fn: TWithTargetHandler = noop): EventHandler => {
  return (event?: EventType): void => {
    return fn(event?.target as TEventTarget, event);
  };
};

export default withTarget;
