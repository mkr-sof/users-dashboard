import React from 'react';
import { User } from '../../types/user';
import styles from './UserRow.module.css';

interface Props {
  user: User;
  onClick: (user: User) => void;
}

const genderColor = (g: string) =>
  g === 'male' ? styles.male : g === 'female' ? styles.female : styles.other;

export const UserRow: React.FC<Props> = ({ user, onClick }) => {
  return (
    <tr className={styles.row} onClick={() => onClick(user)} tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(user)}>
      <td className={styles.cell}>
        <div className={styles.userCell}>
          <div className={styles.avatarWrap}>
            <img src={user.image} alt="" className={styles.avatar} />
            <div className={styles.avatarFallback}>
              {user.firstName[0]}{user.lastName[0]}
            </div>
          </div>
          <div>
            <p className={styles.name}>{user.firstName} {user.lastName}</p>
            <p className={styles.username}>@{user.username}</p>
          </div>
        </div>
      </td>
      <td className={styles.cell}>
        <span className={styles.email}>{user.email}</span>
      </td>
      <td className={styles.cell}>
        <span className={`${styles.genderBadge} ${genderColor(user.gender)}`}>
          {user.gender}
        </span>
      </td>
      <td className={styles.cell}>
        <span className={styles.age}>{user.age}</span>
      </td>
      <td className={styles.cell}>
        <span className={styles.company}>{user.company?.name ?? '—'}</span>
        {user.company?.title && (
          <p className={styles.companyTitle}>{user.company.title}</p>
        )}
      </td>
    </tr>
  );
};
