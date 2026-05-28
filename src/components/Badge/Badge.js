import styles from './Badge.module.css';

export default function Badge({ children, color = 'primary' }) {
  // color can be: primary, secondary, accent, info, pink, green
  return (
    <span className={`${styles.badge} ${styles[color]}`}>
      {children}
    </span>
  );
}
