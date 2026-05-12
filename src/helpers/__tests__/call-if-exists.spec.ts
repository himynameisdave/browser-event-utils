import callIfExists from '../call-if-exists';
import { EventType } from '../../index.d';


describe('callIfExists', () => {
  it(`doesn't fall over when you pass it bad values`, () => {
    expect(() => callIfExists()()).not.toThrow();
  });
  it('does nothing/returns undefined if event does not exist', () => {
    const mockEvent = null;
    const result = callIfExists('someMethod')(mockEvent);
    expect(result).toBeUndefined();
  });
  it('does nothing/returns undefined if event[method] does not exist', () => {
    const mockEvent = {
      preventDefault: jest.fn(),
    };
    const result = callIfExists('doesNotExist')(mockEvent);
    expect(result).toBeUndefined();
  });
  it('does nothing/returns undefined if event[method] is not callable', () => {
    const mockEvent = {
      preventDefault: 'not a function',
    } as unknown as EventType;
    const result = callIfExists('preventDefault')(mockEvent);
    expect(result).toBeUndefined();
  });
  it('calls event[method] if it exists', () => {
    const mockEvent = {
      preventDefault: jest.fn(),
    };
    callIfExists('preventDefault')(mockEvent);
    expect(mockEvent.preventDefault).toHaveBeenCalled();
  });
});
