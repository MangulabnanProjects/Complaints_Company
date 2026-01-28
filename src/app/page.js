import AiDemo from '@/components/AiDemo';
import FloatingButton from '@/components/FloatingButton';
import styles from './page.module.css';

export default function Home() {
  const processSteps = [
    {
      icon: '📥',
      title: '1. Receive & Collect',
      description: 'All client complaints and feedback are received through multiple channels and automatically collected into our centralized system. Each submission is assigned a unique tracking ID for easy reference.',
    },
    {
      icon: '🤖',
      title: '2. AI Analysis & Summary',
      description: 'Our advanced AI technology analyzes and summarizes long, complex complaints into clear, concise reports. This helps employees quickly understand the core issues without reading lengthy submissions.',
    },
    {
      icon: '👤',
      title: '3. Employee Review',
      description: 'Employees review the AI-generated summaries and can access the full complaint for deeper understanding. They verify the accuracy and add context before proceeding with the resolution process.',
    },
    {
      icon: '📋',
      title: '4. Proper Documentation',
      description: 'All findings are properly documented with detailed notes. Employees ensure every aspect of the complaint is understood and recorded for accurate reporting and future reference.',
    },
    {
      icon: '📤',
      title: '5. Report to Management',
      description: 'Comprehensive reports are escalated to higher management or the relevant company departments. Decision-makers receive clear insights to address issues and implement solutions effectively.',
    },
    {
      icon: '✅',
      title: '6. Resolve & Improve',
      description: 'The company takes action based on the reports, resolving client issues and implementing improvements. Feedback loops ensure continuous enhancement of products, services, and customer experience.',
    },
  ];

  const feedbackBenefits = [
    {
      icon: '🤖',
      title: 'AI-Powered Summaries',
      description: 'Our AI instantly analyzes lengthy complaints and generates easy-to-understand summaries, saving employees hours of reading time.',
    },
    {
      icon: '📊',
      title: 'Clear Reporting',
      description: 'Structured reports are automatically generated for management, ensuring decision-makers get the insights they need to act quickly.',
    },
    {
      icon: '⚡',
      title: 'Faster Resolution',
      description: 'With AI handling the analysis, employees can focus on understanding context and solving problems rather than deciphering long complaints.',
    },
    {
      icon: '📈',
      title: 'Continuous Improvement',
      description: 'Feedback patterns are identified and reported to help companies improve their products, services, and overall customer experience.',
    },
  ];

  return (
    <div className={styles.container}>
      {/* Hero Section with Background Image */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>The Complaints Company</h1>
          <p className={styles.heroSubtitle}>
            Your trusted partner in managing customer complaints and feedback.
            We help businesses transform client concerns into opportunities for growth and improvement.
          </p>
        </div>
        <div className={styles.heroOverlay}></div>
      </section>

      {/* Feedback Benefits Section */}
      <section className={styles.feedbackSection}>
        <div className={styles.sectionContainer}>
          <h2 className={styles.sectionTitle}>How Client Feedback Drives Your Success</h2>
          <p className={styles.sectionSubtitle}>
            Every piece of feedback is a stepping stone towards excellence
          </p>

          <div className={styles.benefitsGrid}>
            {feedbackBenefits.map((benefit, index) => (
              <div key={index} className={styles.benefitCard}>
                <div className={styles.benefitIcon}>{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Demo Animation */}
      <AiDemo />

      {/* Privacy & Confidentiality Section */}
      <section className={styles.privacySection}>
        <div className={styles.sectionContainer}>
          <div className={styles.privacyContent}>
            <div className={styles.privacyIcon}>🔒</div>
            <h2>Your Data is Protected by Law</h2>
            <p className={styles.privacyMain}>
              We take client confidentiality extremely seriously. Under the <strong>Data Privacy Act</strong>,
              all personal information submitted through our complaint management system is fully protected
              and handled with the highest level of security.
            </p>

            <div className={styles.privacyFeatures}>
              <div className={styles.privacyFeature}>
                <span className={styles.checkIcon}>✓</span>
                <div>
                  <h4>Anonymous Processing</h4>
                  <p>Employee handlers only see anonymized complaint details - no personal identifying information is visible during the resolution process.</p>
                </div>
              </div>
              <div className={styles.privacyFeature}>
                <span className={styles.checkIcon}>✓</span>
                <div>
                  <h4>Strict Access Control</h4>
                  <p>Personal data is encrypted and accessible only to authorized personnel on a need-to-know basis, ensuring maximum privacy protection.</p>
                </div>
              </div>
              <div className={styles.privacyFeature}>
                <span className={styles.checkIcon}>✓</span>
                <div>
                  <h4>Legal Compliance</h4>
                  <p>Our systems are fully compliant with national and international privacy regulations, protecting both your clients and your business.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className={styles.detailsSection}>
        <div className={styles.sectionContainer}>
          <h2 className={styles.sectionTitle}>How We Manage Client Complaints</h2>
          <p className={styles.sectionSubtitle}>
            Empowering your team with streamlined complaint management processes
          </p>

          <div className={styles.processGrid}>
            {processSteps.map((step, index) => (
              <div key={index} className={styles.processCard}>
                <div className={styles.cardIcon}>{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className={styles.infoBox}>
            <h3>Why Effective Complaint Management Matters</h3>
            <p>
              A well-structured complaint management system transforms customer grievances into
              opportunities for improvement. By systematically addressing client concerns, companies
              can enhance customer satisfaction, build loyalty, and gain valuable insights for business
              growth. Our platform provides all the tools your team needs to handle complaints
              efficiently and professionally.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta-section" className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2>Ready to Transform Your Complaint Management?</h2>
          <p>Join hundreds of businesses using AI to streamline their customer feedback process</p>
          <a href="/get-started" className={styles.ctaButton}>
            Let's Get Started
            <span className={styles.ctaArrow}>→</span>
          </a>
        </div>
      </section>

      <FloatingButton />
    </div>
  );
}
