import { describe, expect, it } from 'vitest';
import { createUser, getUser } from './users.js';

describe('createUser and getUser', () => {
  it('round-trips a created user via getUser', () => {
    const user = createUser('Alice');
    expect(user.id).toMatch(/^u_[a-z0-9]+$/);
    expect(user.name).toBe('Alice');
    expect(typeof user.createdAt).toBe('number');

    const found = getUser(user.id);
    expect(found).toEqual(user);
  });

  it('getUser returns null for unknown id', () => {
    expect(getUser('unknown-id')).toBeNull();
  });
});