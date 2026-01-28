import styles from './Footer.module.css';

const Footer = () => {
    const quickLinks = [
        { label: 'Home', href: '#' },
        { label: 'About Us', href: '#' },
        { label: 'Services', href: '#' },
        { label: 'Contact', href: '#' },
    ];

    const contactInfo = [
        { icon: '📧', text: 'info@complaintscompany.com' },
        { icon: '📞', text: '+1 (555) 123-4567' },
        { icon: '📍', text: '123 Business Street, Suite 100' },
    ];

    const socialLinks = [
        { label: 'LinkedIn', href: '#' },
        { label: 'Twitter', href: '#' },
        { label: 'Facebook', href: '#' },
    ];

    return (
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>
                <div className={styles.footerSection}>
                    <h4>The Complaints Company</h4>
                    <p>Professional complaint management solutions for modern businesses.</p>
                </div>

                <div className={styles.footerSection}>
                    <h4>Quick Links</h4>
                    <ul>
                        {quickLinks.map((link, index) => (
                            <li key={index}>
                                <a href={link.href}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={styles.footerSection}>
                    <h4>Contact Info</h4>
                    <ul>
                        {contactInfo.map((item, index) => (
                            <li key={index}>
                                {item.icon} {item.text}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={styles.footerSection}>
                    <h4>Follow Us</h4>
                    <div className={styles.socialLinks}>
                        {socialLinks.map((link, index) => (
                            <a key={index} href={link.href} className={styles.socialIcon}>
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className={styles.footerBottom}>
                <p>&copy; {new Date().getFullYear()} The Complaints Company. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
