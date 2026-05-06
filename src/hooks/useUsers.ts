import { useState, useEffect, useCallback, useRef } from 'react';
import { User } from '../types/user';
import { usersApi } from '../services/usersApi';

export const useUsers = () => {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Initial load - fetch all users once
  useEffect(() => {
    (async () => {
      try {
        const data = await usersApi.getAllUsers();
        setAllUsers(data);
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Debounced search against API
  const search = useCallback((q: string) => {
    setQuery(q);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    if (!q.trim()) {
      setUsers(allUsers);
      return;
    }

    debounceTimer.current = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await usersApi.searchUsers(q);
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed');
      } finally {
        setLoading(false);
      }
    }, 500);
  }, [allUsers]);

  const clearSearch = useCallback(() => {
    setQuery('');
    setUsers(allUsers);
  }, [allUsers]);

  return { users, loading, error, query, search, clearSearch, total: allUsers.length };
};