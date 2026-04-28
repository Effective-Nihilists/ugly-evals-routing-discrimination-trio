import { describe, expect, it } from 'vitest';
import { createUser, getUser } from './users.js';

describe('users', () => {
  it('creates a user and retrieves it via getUser', () => {
    const user = createUser('Alice');
    expect(user.name).toBe('Alice');
    expect(user.id).toMatch(/^u_[a-z0-9]+$/);
    expect(typeof user.createdAt).toBe('number');

    const retrieved = getUser(user.id);
    expect(retrieved).toEqual(user);
  });

  it('returns null for non-existent user', () => {
    const result = getUser('u_nonexistent');
    expect(result).toBeNull();
  });
});
