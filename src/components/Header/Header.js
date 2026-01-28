'use client';

import { useState } from 'react';
import styles from './Header.module.css';

const Header = () => {
    const [activeDropdown, setActiveDropdown] = useState(null);

    const navigationItems = [
        {
            id: 'services',
            label: 'Services',
            hasDropdown: true,
            dropdownItems: [
                { label: 'Complaint Resolution', href: '#' },
                { label: 'Client Support', href: '#' },
                { label: 'Escalation Management', href: '#' },
                { label: 'Analytics & Reports', href: '#' },
            ],
        },
        {
            id: 'resources',
            label: 'Resources',
            hasDropdown: true,
            dropdownItems: [
                { label: 'Documentation', href: '#' },
                { label: 'Training Materials', href: '#' },
                { label: 'Best Practices', href: '#' },
                { label: 'FAQs', href: '#' },
            ],
        },
        { id: 'dashboard', label: 'Dashboard', href: '/dashboard' },
        { id: 'reports', label: 'Reports', href: '/report' },
        { id: 'team', label: 'Team', href: '#' },
        { id: 'contact', label: 'Contact', href: '#' },
    ];

    const handleMouseEnter = (id) => {
        setActiveDropdown(id);
    };

    const handleMouseLeave = () => {
        setActiveDropdown(null);
    };

    return (
        <header className={styles.header}>
            <div className={styles.headerContainer}>
                <nav className={styles.navLeft}>
                    {navigationItems.map((item) => (
                        <div
                            key={item.id}
                            className={`${styles.navItem} ${item.hasDropdown ? styles.dropdown : ''}`}
                            onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.id)}
                            onMouseLeave={handleMouseLeave}
                        >
                            {item.hasDropdown ? (
                                <>
                                    <button className={styles.navBtn}>
                                        {item.label}
                                        <span className={`${styles.arrow} ${activeDropdown === item.id ? styles.arrowActive : ''}`}>
                                            ▼
                                        </span>
                                    </button>
                                    <div className={`${styles.dropdownMenu} ${activeDropdown === item.id ? styles.dropdownActive : ''}`}>
                                        {item.dropdownItems.map((dropdownItem, index) => (
                                            <a key={index} href={dropdownItem.href} className={styles.dropdownItem}>
                                                {dropdownItem.label}
                                            </a>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <a href={item.href} className={styles.navBtn}>
                                    {item.label}
                                </a>
                            )}
                        </div>
                    ))}
                </nav>

                <div className={styles.logo}>
                    <a href="/" style={{ textDecoration: 'none' }}>
                        <h1>The Complaints Company</h1>
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Header;
