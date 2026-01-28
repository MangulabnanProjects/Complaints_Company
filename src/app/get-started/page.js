import styles from './page.module.css';

export default function GetStarted() {
    return (
        <div className={styles.container}>
            {/* Hero Section */}
            <section className={styles.heroSection}>
                <h1 className={styles.heroTitle}>Get Started with The Complaints Company</h1>
                <p className={styles.heroSubtitle}>
                    Start transforming your customer complaints into actionable insights today
                </p>
            </section>

            {/* Steps Section */}
            <section className={styles.stepsSection}>
                <h2 className={styles.sectionTitle}>How to Get Started</h2>

                <div className={styles.stepsGrid}>
                    <div className={styles.stepCard}>
                        <div className={styles.stepNumber}>1</div>
                        <h3>Create Your Account</h3>
                        <p>Sign up for a free trial and set up your company profile in minutes.</p>
                    </div>

                    <div className={styles.stepCard}>
                        <div className={styles.stepNumber}>2</div>
                        <h3>Configure Your System</h3>
                        <p>Customize complaint categories, assign team members, and set up workflows.</p>
                    </div>

                    <div className={styles.stepCard}>
                        <div className={styles.stepNumber}>3</div>
                        <h3>Start Receiving Complaints</h3>
                        <p>Integrate our system with your channels and let AI handle the analysis.</p>
                    </div>

                    <div className={styles.stepCard}>
                        <div className={styles.stepNumber}>4</div>
                        <h3>Review & Resolve</h3>
                        <p>Your team reviews AI summaries and takes action to resolve issues quickly.</p>
                    </div>
                </div>
            </section>

            {/* Contact Form Placeholder */}
            <section className={styles.contactSection}>
                <div className={styles.contactBox}>
                    <h2>Request a Demo</h2>
                    <p>Fill out the form below and our team will contact you within 24 hours.</p>

                    <form className={styles.contactForm}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name">Full Name</label>
                            <input type="text" id="name" placeholder="Enter your name" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="email">Email Address</label>
                            <input type="email" id="email" placeholder="Enter your email" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="company">Company Name</label>
                            <input type="text" id="company" placeholder="Enter your company name" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="message">Message (Optional)</label>
                            <textarea id="message" rows="4" placeholder="Tell us about your needs"></textarea>
                        </div>

                        <button type="submit" className={styles.submitButton}>
                            Request Demo
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
}
