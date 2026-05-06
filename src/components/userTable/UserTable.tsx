import React, { useState, useMemo } from 'react';
import { useUsers } from '../../hooks/useUsers';
import { UserRow } from '../userRow/UserRow';
import { UserModal } from '../userModal/UserModal';
import { SearchInput } from '../searchinput/SearchInput';
import { User, SortField, SortDirection } from '../../types/user';
import styles from './UserTable.module.css';

const PAGE_SIZE = 15;

type GenderFilter = 'all' | 'male' | 'female';

const SortIcon: React.FC<{ active: boolean; dir: SortDirection }> = ({ active, dir }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ marginLeft: 4, opacity: active ? 1 : 0.3 }}>
    {dir === 'asc' || !active
      ? <path d="M6 2L10 8H2L6 2Z" fill="currentColor" />
      : <path d="M6 10L2 4H10L6 10Z" fill="currentColor" />}
  </svg>
);

export const UserTable: React.FC = () => {
  const { users, loading, error, query, search, clearSearch, total } = useUsers();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [sortField, setSortField] = useState<SortField>('firstName');
  const [sortDir, setSortDir] = useState<SortDirection>('asc');
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('all');
  const [page, setPage] = useState(1);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setPage(1);
  };

  const filtered = useMemo(() => {
    let list = genderFilter === 'all' ? users : users.filter((u) => u.gender === genderFilter);
    list = [...list].sort((a, b) => {
      let av: string | number, bv: string | number;
      if (sortField === 'firstName') { av = a.firstName.toLowerCase(); bv = b.firstName.toLowerCase(); }
      else if (sortField === 'age') { av = a.age; bv = b.age; }
      else if (sortField === 'gender') { av = a.gender; bv = b.gender; }
      else { av = (a.company?.name ?? '').toLowerCase(); bv = (b.company?.name ?? '').toLowerCase(); }
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return list;
  }, [users, sortField, sortDir, genderFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const thProps = (field: SortField) => ({
    className: `${styles.th} ${styles.sortable} ${sortField === field ? styles.activeSort : ''}`,
    onClick: () => { handleSort(field); },
  });

  if (error) return (
    <div className={styles.errorState}>
      <p className={styles.errorText}>⚠ {error}</p>
      <button className={styles.retryBtn} onClick={() => window.location.reload()}>Retry</button>
    </div>
  );

  return (
    <>
      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}

      <div className={styles.toolbar}>
        <SearchInput value={query} onChange={(q) => { search(q); setPage(1); }} onClear={() => { clearSearch(); setPage(1); }} />

        <div className={styles.filters}>
          {(['all', 'male', 'female'] as GenderFilter[]).map((g) => (
            <button
              key={g}
              className={`${styles.filterBtn} ${genderFilter === g ? styles.active : ''}`}
              onClick={() => { setGenderFilter(g); setPage(1); }}
            >
              {g === 'all' ? 'All' : g.charAt(0).toUpperCase() + g.slice(1)}
            </button>
          ))}
        </div>

        <div className={styles.stats}>
          {loading ? 'Loading…' : `${filtered.length} of ${total} users`}
        </div>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th {...thProps('firstName')}>Name <SortIcon active={sortField === 'firstName'} dir={sortDir} /></th>
              <th className={styles.th}>Email</th>
              <th {...thProps('gender')}>Gender <SortIcon active={sortField === 'gender'} dir={sortDir} /></th>
              <th {...thProps('age')}>Age <SortIcon active={sortField === 'age'} dir={sortDir} /></th>
              <th {...thProps('company')}>Company <SortIcon active={sortField === 'company'} dir={sortDir} /></th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: PAGE_SIZE }).map((_, i) => (
                  <tr key={`skeleton-${i}`} className={styles.skeletonRow}>
                    {Array.from({ length: 5 }).map((_, j) => (
                      <td key={j} className={styles.skeletonCell}>
                        <div className={styles.skeletonBar} style={{ width: j === 0 ? '160px' : j === 1 ? '200px' : '80px' }} />
                      </td>
                    ))}
                  </tr>
                ))
              : paginated.length > 0
                ? paginated.map((user) => (
                    <UserRow key={user.id} user={user} onClick={setSelectedUser} />
                  ))
                : (
                  <tr>
                    <td colSpan={5} className={styles.emptyCell}>
                      No users found{query ? ` for "${query}"` : ''}.
                    </td>
                  </tr>
                )}
          </tbody>
        </table>
      </div>

      {!loading && totalPages > 1 && (
        <div className={styles.pagination}>
          <button className={styles.pageBtn} onClick={() => setPage((p) => p - 1)} disabled={page === 1}>← Prev</button>
          <span className={styles.pageInfo}>Page {page} of {totalPages}</span>
          <button className={styles.pageBtn} onClick={() => setPage((p) => p + 1)} disabled={page === totalPages}>Next →</button>
        </div>
      )}
    </>
  );
};
