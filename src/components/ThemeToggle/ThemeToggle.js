'use client';

import { useTheme } from '@/context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import styles from './ThemeToggle.module.css';

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) return <div className={styles.placeholder} />;

  return (
    <button
      onClick={toggleTheme}
      className={`duo-btn ${styles.toggleBtn}`}
      aria-label="Toggle dark mode"
    >
      {theme === 'light' ? (
        <Moon className={styles.icon} size={20} />
      ) : (
        <Sun className={styles.icon} size={20} />
      )}
    </button>
  );
}
