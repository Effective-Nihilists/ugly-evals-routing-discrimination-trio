import { describe, expect, it } from 'vitest';
import { createUser, getUser } from './users.js';

describe('users', () => {
  it('round-trips a created user through getUser', () => {
    const user = createUser('Alice');
    expect(user.id).toMatch(/^u_[a-z0-9]{8}$/);
    expect(user.name).toBe('Alice');
    expect(typeof user.createdAt).toBe('number');

    const fetched = getUser(user.id);
    expect(fetched).toEqual(user);
  });

  it('returns null for an unknown id', () => {
    expect(getUser('u_notexist')).toBeNull();
  });
});
