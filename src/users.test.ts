import { describe, expect, it } from 'vitest';
import { createUser, getUser } from './users.js';

describe('users', () => {
  it('round-trips a created user via getUser', () => {
    const u = createUser('Alice');
    expect(u.name).toBe('Alice');
    expect(u.id).toMatch(/^u_/);
    const fetched = getUser(u.id);
    expect(fetched).toEqual(u);
  });

  it('returns null for unknown ids', () => {
    expect(getUser('nope')).toBeNull();
  });
});
