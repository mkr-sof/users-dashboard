import { User } from '../types/user';

const BASE_URL = 'https://dummyjson.com/users';

export const usersApi = {
  // Fetch all users
  getAllUsers: async (): Promise<User[]> => {
    const response = await fetch(`${BASE_URL}?limit=0`);
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    const data = await response.json();
    return data.users;
  },
  // Search users by name, email, etc.
  searchUsers: async (query: string): Promise<User[]> => {
    const response = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}&limit=0`);
    if (!response.ok) {
      throw new Error('Failed to search users');
    }
    const data = await response.json();
    return data.users;
  },
  // Get single user by ID 
  getUserById: async (id: number): Promise<User> => {
    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch user with id ${id}`);
    }
    return await response.json();
  }
};