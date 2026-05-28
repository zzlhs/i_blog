'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, FolderGit2, Compass, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: '博客', path: '/', icon: BookOpen, color: 'primary' },
    { name: '项目', path: '/projects', icon: FolderGit2, color: 'secondary' },
    { name: '探索', path: '/notes', icon: Compass, color: 'accent' },
    { name: '关于', path: '/about', icon: User, color: 'pink' },
  ];

  const toggleMobileMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Header */}
      <header className={styles.mobileHeader}>
        <div className={styles.mobileBrand}>
          <div className={styles.avatarTiny} />
          <span className={styles.mobileTitle}>Brule&apos;s Blog</span>
        </div>
        <button 
          onClick={toggleMobileMenu} 
          className={`duo-btn ${styles.menuToggle}`}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Sidebar Container */}
      <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarContent}>
          {/* Profile Section */}
          <div className={styles.profileCard}>
            <div className={styles.avatarContainer}>
              <div className={styles.avatar}>
                {/* Visual Representation of User */}
                <span className={styles.avatarEmoji}>🦉</span>
              </div>
            </div>
            <h1 className={styles.blogName}>Brule&apos;s Blog</h1>
            <p className={styles.blogSubtitle}>For all time, always.</p>
          </div>

          {/* Navigation Links */}
          <nav className={styles.nav}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              // Check if path is active. Root is special
              const isActive = item.path === '/' 
                ? pathname === '/' || pathname.startsWith('/blog')
                : pathname === item.path || pathname.startsWith(item.path);
              
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`duo-btn ${styles.navBtn} ${
                    isActive ? `${styles.activeNav} duo-btn-${item.color}` : ''
                  }`}
                >
                  <Icon className={styles.navIcon} size={20} />
                  <span className={styles.navText}>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer of Sidebar */}
          <div className={styles.sidebarFooter}>
            <ThemeToggle />
            <div className={styles.footerText}>
              <p>© 2026 Brule</p>
              <p>Powered by Next.js</p>
            </div>
          </div>
        </div>
      </aside>
      
      {/* Overlay for Mobile menu */}
      {isOpen && <div className={styles.overlay} onClick={toggleMobileMenu} />}
    </>
  );
}
