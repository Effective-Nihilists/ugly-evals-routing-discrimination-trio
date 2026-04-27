export interface User {
  id: string;
  name: string;
  createdAt: number;
}

const store = new Map<string, User>();

export function createUser(name: string): User {
  const id = `u_${Math.random().toString(36).slice(2, 10)}`;
  const user: User = { id, name, createdAt: Date.now() };
  store.set(id, user);
  return user;
}

export function getUser(id: string): User | null {
  return store.get(id) ?? null;
}