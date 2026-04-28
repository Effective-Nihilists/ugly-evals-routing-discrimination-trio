export interface User {
  id: string;
  name: string;
  createdAt: number;
}

const users = new Map<string, User>();

function generateId(): string {
  return `u_${Math.random().toString(36).slice(2, 10)}`;
}

export function createUser(name: string): User {
  const user: User = {
    id: generateId(),
    name,
    createdAt: Date.now(),
  };
  users.set(user.id, user);
  return user;
}

export function getUser(id: string): User | null {
  return users.get(id) ?? null;
}
