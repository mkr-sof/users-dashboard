import React, { useEffect, useRef } from 'react';
import { User } from '../../types/user';
import { Skeleton } from '../skeleton/Skeleton';
import styles from './UserModal.module.css';

interface Props {
  user: User | null;
  onClose: () => void;
  loading?: boolean;
}

const InfoRow: React.FC<{ label: string; value?: string | number; loading?: boolean }> = ({ label, value, loading }) => (
  <div className={styles.infoRow}>
    <span className={styles.label}>{label}</span>
    {loading ? (
      <Skeleton width="120px" height="14px" />
    ) : (
      <span className={styles.value}>{value ?? '—'}</span>
    )}
  </div>
);

const Section: React.FC<{ title: string; children: React.ReactNode; loading?: boolean }> = ({ title, children, loading }) => (
  <div className={styles.section}>
    {loading ? (
      <Skeleton width="140px" height="16px" />
    ) : (
      <h3 className={styles.sectionTitle}>{title}</h3>
    )}
    {children}
  </div>
);

export const UserModal: React.FC<Props> = ({ user, onClose, loading = false }) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Close on backdrop click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  if (!user) return null;

  const fullName = loading ? '' : `${user.firstName} ${user.lastName}`;
  const initials = loading ? '' : `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();

  return (
    <div className={styles.overlay} ref={overlayRef} onClick={handleOverlayClick} role="dialog" aria-modal aria-label={fullName}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.avatarWrap}>
            {loading ? (
              <Skeleton width={72} height={72} circle />
            ) : (
              <>
                <img src={user.image} alt={fullName} className={styles.avatar} onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }} />
                <div className={styles.avatarFallback}>{initials}</div>
              </>
            )}
          </div>
          <div className={styles.headerInfo}>
            {loading ? (
              <>
                <Skeleton width="240px" height="20px" />
                <Skeleton width="180px" height="14px" />
                <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                  <Skeleton width="60px" height="20px" />
                  <Skeleton width="70px" height="20px" />
                </div>
              </>
            ) : (
              <>
                <h2 className={styles.name}>{fullName}</h2>
                <p className={styles.role}>{user.company?.title} {user.company?.name ? `@ ${user.company.name}` : ''}</p>
                <div className={styles.badges}>
                  <span className={`${styles.badge} ${styles.badgeGender}`}>{user.gender}</span>
                  <span className={`${styles.badge} ${styles.badgeAge}`}>Age {user.age}</span>
                  {user.role && <span className={`${styles.badge} ${styles.badgeRole}`}>{user.role}</span>}
                </div>
              </>
            )}
          </div>
        </div>

        <div className={styles.body}>
          <Section title="Contact" loading={loading}>
            <InfoRow label="Email" value={user.email} loading={loading} />
            <InfoRow label="Phone" value={user.phone} loading={loading} />
            <InfoRow label="Username" value={`@${user.username}`} loading={loading} />
          </Section>

          <Section title="Address" loading={loading}>
            <InfoRow label="Street" value={user.address?.address} loading={loading} />
            <InfoRow label="City" value={user.address?.city} loading={loading} />
            <InfoRow label="State" value={user.address?.state} loading={loading} />
            <InfoRow label="Country" value={user.address?.country} loading={loading} />
            <InfoRow label="Postal Code" value={user.address?.postalCode} loading={loading} />
          </Section>

          <Section title="Company" loading={loading}>
            <InfoRow label="Name" value={user.company?.name} loading={loading} />
            <InfoRow label="Title" value={user.company?.title} loading={loading} />
            <InfoRow label="Department" value={user.company?.department} loading={loading} />
          </Section>

          <Section title="Personal" loading={loading}>
            <InfoRow label="Blood Group" value={user.bloodGroup} loading={loading} />
            <InfoRow label="Height" value={user.height ? `${user.height} cm` : undefined} loading={loading} />
            <InfoRow label="Weight" value={user.weight ? `${user.weight} kg` : undefined} loading={loading} />
            <InfoRow label="Eye Color" value={user.eyeColor} loading={loading} />
            <InfoRow label="Hair" value={user.hair ? `${user.hair.color} / ${user.hair.type}` : undefined} loading={loading} />
            <InfoRow label="University" value={user.university} loading={loading} />
          </Section>

          <Section title="Bank" loading={loading}>
            <InfoRow label="Card Type" value={user.bank?.cardType} loading={loading} />
            <InfoRow label="Currency" value={user.bank?.currency} loading={loading} />
          </Section>
        </div>
      </div>
    </div>
  );
};
