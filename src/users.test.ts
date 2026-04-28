import { describe, expect, it } from 'vitest';
import { createUser, getUser } from './users.js';

describe('users', () => {
  it('round-trips a created user via getUser', () => {
    const created = createUser('Alice');
    const fetched = getUser(created.id);
    expect(fetched).not.toBeNull();
    expect(fetched!.id).toBe(created.id);
    expect(fetched!.name).toBe('Alice');
    expect(fetched!.createdAt).toBe(created.createdAt);
  });
});
