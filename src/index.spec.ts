import { SERVICE_NAME } from './index';

describe('management', () => {
  it('should export SERVICE_NAME', () => {
    expect(SERVICE_NAME).toBe('management');
  });
});