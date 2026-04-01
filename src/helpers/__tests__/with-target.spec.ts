/* eslint-disable @typescript-eslint/explicit-function-return-type */
import withTarget from '../with-target';


describe('withTarget', () => {
  it(`doesn't fall over when you pass it bad values`, () => {
    expect(() => withTarget()()).not.toThrow();
  });
  it('calls the provided method with event.target (if it exists)', () => {
    const mockEvent = {
      target: document.createElement('input'),
    } as EventWithInputTarget;
    const mock = jest.fn();
    withTarget(mock)(mockEvent);
    expect(mock).toHaveBeenCalledWith(mockEvent.target, mockEvent);
  });
});

type EventWithInputTarget = Event & {
  target: HTMLInputElement;
};
