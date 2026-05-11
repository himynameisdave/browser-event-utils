/* eslint-disable @typescript-eslint/explicit-function-return-type */
import withTarget from '../with-target';
import { EventType } from '../../index.d';


describe('withTarget', () => {
  it(`doesn't fall over when you pass it bad values`, () => {
    expect(() => withTarget()()).not.toThrow();
  });
  it('calls the provided method with event.target (if it exists)', () => {
    const target = document.createElement('button');
    const mockEvent = { target } as EventType;
    const mock = jest.fn();
    withTarget(mock)(mockEvent);
    expect(mock).toHaveBeenCalledWith(target, mockEvent);
  });
});
