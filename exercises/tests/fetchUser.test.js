import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchRandomUser } from '../src/fetchUser.js';

const mockUser = {
  name: { first: 'John', last: 'Doe' },
  email: 'john.doe@example.com',
  location: { city: 'New York', country: 'USA' },
};

function mockFetchSuccess() {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ results: [mockUser] }),
  });
}

function mockFetchFailure() {
  global.fetch = vi.fn().mockResolvedValue({ ok: false });
}

beforeEach(() => mockFetchSuccess());
afterEach(() => vi.restoreAllMocks());

describe('fetchRandomUser', () => {
  it('should fetch a random user from the API', async () => {
    const user = await fetchRandomUser();
    expect(user).toBeDefined();
  });

  it('should contain basic user information', async () => {
    const user = await fetchRandomUser();
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('location');
  });

  it('should contain a name with first and last', async () => {
    const user = await fetchRandomUser();
    expect(user.name).toHaveProperty('first');
    expect(user.name).toHaveProperty('last');
    expect(typeof user.name.first).toBe('string');
    expect(typeof user.name.last).toBe('string');
  });

  it('should contain a valid email', async () => {
    const user = await fetchRandomUser();
    expect(user.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it('should throw if the HTTP response is invalid', async () => {
    mockFetchFailure();
    await expect(fetchRandomUser()).rejects.toThrow('Failed to fetch random user');
  });
});
