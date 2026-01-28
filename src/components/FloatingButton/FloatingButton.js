'use client';

import { useState, useEffect } from 'react';
import styles from './FloatingButton.module.css';

const FloatingButton = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const footer = document.querySelector('footer');

        if (!footer) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                // Hide button when footer is visible
                setIsVisible(!entry.isIntersecting);
            },
            { threshold: 0.1 }
        );

        observer.observe(footer);

        return () => {
            observer.unobserve(footer);
        };
    }, []);

    if (!isVisible) return null;

    const handleClick = (e) => {
        e.preventDefault();
        const ctaSection = document.getElementById('cta-section');
        if (ctaSection) {
            ctaSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    return (
        <button onClick={handleClick} className={styles.floatingButton}>
            <span className={styles.buttonText}>Let's Get Started</span>
            <span className={styles.buttonIcon}>→</span>
        </button>
    );
};

export default FloatingButton;
