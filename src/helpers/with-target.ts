import noop from './noop';
import { EventType, EventHandler } from '../index.d';


export type TEventTarget = EventTarget | undefined;
export type TWithTargetHandler<TTarget extends EventTarget = EventTarget> =
  (target?: TTarget, event?: EventType) => void;
export type TWithTarget =
  <TTarget extends EventTarget = EventTarget>(
    fn?: TWithTargetHandler<TTarget>,
  ) => EventHandler;

/**
 * Calls a fn with event.target (if it exists)
 *
 * @param fn Function which will be called with event.target (if it exists)
 */
const withTarget: TWithTarget = <TTarget extends EventTarget = EventTarget>(
  fn: TWithTargetHandler<TTarget> = noop,
): EventHandler => {
  return (event?: EventType): void => {
    return fn((event?.target ?? undefined) as TTarget | undefined, event);
  };
};

export default withTarget;
