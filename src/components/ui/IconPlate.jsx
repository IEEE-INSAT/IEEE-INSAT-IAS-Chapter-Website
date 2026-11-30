import Screws from '@/components/ui/Screws';
import styles from './IconPlate.module.scss';

/**
 * An icon mounted on a small machined steel plate held by four corner screws.
 * Hovering the plate tilts it toward the pointer and backs the far screws out
 * (see ui/Screws). Pass the lucide component as `icon`.
 */
export default function IconPlate({ icon: Icon, size = 46, iconSize = 18, className = '' }) {
  return (
    <span className={`${styles.plate} ${className}`} style={{ '--plate': `${size}px` }}>
      <Screws size={Math.max(4, Math.round(size * 0.11))} inset={Math.round(size * 0.085)} tilt={12} tone="black" />
      <Icon size={iconSize} strokeWidth={1.7} className={styles.icon} aria-hidden="true" />
    </span>
  );
}
