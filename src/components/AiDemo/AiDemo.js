'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './AiDemo.module.css';

const AiDemo = () => {
    const [step, setStep] = useState(0);
    const [scenarioIndex, setScenarioIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    const scenarios = [
        {
            complaints: [
                "I am extremely frustrated with the service I received last week.",
                "I ordered product #45892 on January 15th and was promised delivery within 3-5 business days.",
                "However, it has now been over two weeks and I still haven't received my order.",
                "I've tried calling customer support multiple times but was put on hold for over 45 minutes each time.",
                "This is completely unacceptable and I demand a full refund immediately.",
            ],
            summary: {
                topic: "Delayed Order & Poor Support",
                points: [
                    "Order #45892 not delivered (2+ weeks)",
                    "Support calls failed (45+ min wait)",
                    "Customer requesting full refund",
                ]
            },
            action: "Escalate to Logistics & Issue Refund"
        },
        {
            complaints: [
                "I'm writing to express my disappointment with your mobile app.",
                "The app crashes constantly whenever I try to check my account balance.",
                "I've reinstalled it three times and the problem persists.",
                "This is affecting my ability to manage my finances on the go.",
                "Please fix these technical issues as soon as possible.",
            ],
            summary: {
                topic: "Mobile App Technical Issues",
                points: [
                    "App crashes when checking balance",
                    "Reinstallation did not fix issue",
                    "Urgent fix requested by user",
                ]
            },
            action: "Forward to Tech Team for Bug Fix"
        },
        {
            complaints: [
                "I recently purchased a laptop from your store and I'm very unhappy.",
                "The battery drains completely within 2 hours of unplugging.",
                "The screen also has a noticeable flicker that gives me headaches.",
                "I brought it to your service center but they said there's nothing wrong.",
                "I want either a replacement or a full refund for this defective product.",
            ],
            summary: {
                topic: "Defective Product Complaint",
                points: [
                    "Laptop battery lasts only 2 hours",
                    "Screen flicker causing headaches",
                    "Requesting replacement or refund",
                ]
            },
            action: "Process Product Replacement Request"
        },
        {
            complaints: [
                "Your billing department has been charging me incorrectly for months.",
                "I cancelled my premium subscription back in October but I'm still being charged $49.99.",
                "I have sent multiple emails but received only automated responses.",
                "I have bank statements proving I should have been refunded $199.96.",
                "Please address this immediately and process my refund.",
            ],
            summary: {
                topic: "Incorrect Billing Issue",
                points: [
                    "Charged after cancellation",
                    "4 months incorrect ($199.96)",
                    "No response from billing dept",
                ]
            },
            action: "Process Refund & Fix Billing System"
        },
        {
            complaints: [
                "I had an appointment scheduled for 2 PM yesterday but waited for over an hour.",
                "When I was finally seen, the staff member was rude and dismissive.",
                "They barely listened to my concerns and rushed through the consultation.",
                "I was given incorrect information that caused me additional problems.",
                "I demand an apology and a proper follow-up consultation.",
            ],
            summary: {
                topic: "Poor Customer Service",
                points: [
                    "1+ hour wait despite appointment",
                    "Staff was rude and dismissive",
                    "Incorrect info provided to customer",
                ]
            },
            action: "Schedule Follow-up & Staff Training"
        },
        {
            complaints: [
                "I've been a loyal customer for 10 years and this is how I'm treated.",
                "My account was suddenly suspended without any prior warning or explanation.",
                "All my saved data, purchase history, and rewards points are now inaccessible.",
                "I called support and they couldn't give me a clear reason for the suspension.",
                "I need my account restored immediately with all my data intact.",
            ],
            summary: {
                topic: "Account Suspension Issue",
                points: [
                    "10-year customer suspended",
                    "No warning or explanation given",
                    "Lost access to data and rewards",
                ]
            },
            action: "Restore Account & Investigate Cause"
        },
    ];

    const currentScenario = scenarios[scenarioIndex];
    const complaintLines = currentScenario.complaints;
    const summary = currentScenario.summary;

    // Intersection Observer
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    // Animation timer
    useEffect(() => {
        if (!isVisible) return;

        // Steps: complaints (5) + AI analyzing (2) + summary points (3) + employee reading (2) + reporting (2) + resolved (2)
        const totalSteps = complaintLines.length + 11;

        const timer = setInterval(() => {
            setStep(prev => {
                if (prev >= totalSteps) {
                    setScenarioIndex(prevScenario => (prevScenario + 1) % scenarios.length);
                    return 0;
                }
                return prev + 1;
            });
        }, 1800);

        return () => clearInterval(timer);
    }, [isVisible, complaintLines.length, scenarios.length]);

    // Animation phases
    const isShowingComplaints = step > 0 && step <= complaintLines.length;
    const isAnalyzing = step > complaintLines.length && step <= complaintLines.length + 2;
    const isShowingSummary = step > complaintLines.length + 2 && step <= complaintLines.length + 5;
    const isEmployeeReading = step > complaintLines.length + 5 && step <= complaintLines.length + 7;
    const isReporting = step > complaintLines.length + 7 && step <= complaintLines.length + 9;
    const isResolved = step > complaintLines.length + 9;

    return (
        <section className={styles.demoSection} ref={sectionRef}>
            <div className={styles.demoContainer}>
                <div className={styles.sectionDivider}>
                    <span className={styles.dividerIcon}>🤖</span>
                </div>

                <h2 className={styles.demoTitle}>See AI in Action</h2>
                <p className={styles.demoSubtitle}>
                    Watch the complete workflow from complaint to resolution
                </p>

                {/* Top Row: Complaint and AI Summary Side by Side */}
                <div className={styles.topRow}>
                    {/* Customer Complaint Box */}
                    <div className={styles.column}>
                        <div className={styles.columnHeader}>
                            <div className={styles.customerAvatar}>👤</div>
                            <span>Customer Complaint</span>
                        </div>
                        <div className={styles.complaintBox}>
                            <div className={styles.boxHeader}>
                                <span className={styles.dot}></span>
                                <span className={styles.dot}></span>
                                <span className={styles.dot}></span>
                            </div>
                            <div className={styles.complaintContent}>
                                {complaintLines.slice(0, Math.min(step, complaintLines.length)).map((line, index) => (
                                    <p
                                        key={index}
                                        className={`${styles.complaintLine} ${index === step - 1 && step <= complaintLines.length ? styles.newLine : ''}`}
                                    >
                                        {line}
                                    </p>
                                ))}
                                {isShowingComplaints && <span className={styles.cursor}>|</span>}
                            </div>
                        </div>
                    </div>

                    {/* Arrow */}
                    <div className={`${styles.horizontalArrow} ${step > complaintLines.length ? styles.arrowActive : ''}`}>
                        →
                    </div>

                    {/* AI Summary Box */}
                    <div className={styles.column}>
                        <div className={styles.columnHeader}>
                            <div className={styles.aiAvatar}>🤖</div>
                            <span>AI Summary</span>
                        </div>
                        <div className={`${styles.aiBox} ${step > complaintLines.length ? styles.aiActive : ''}`}>
                            <div className={styles.aiBoxHeader}>AI Analysis Engine</div>

                            {step <= complaintLines.length && (
                                <div className={styles.waiting}>Waiting for complaint...</div>
                            )}

                            {isAnalyzing && (
                                <div className={styles.analyzing}>
                                    <div className={styles.spinner}></div>
                                    <p>Analyzing...</p>
                                </div>
                            )}

                            {(isShowingSummary || isEmployeeReading || isReporting || isResolved) && (
                                <div className={styles.summaryResult}>
                                    <div className={styles.topicBox}>
                                        <span className={styles.topicLabel}>Topic:</span>
                                        <span className={styles.topicValue}>{summary.topic}</span>
                                    </div>
                                    <ul className={styles.summaryList}>
                                        {summary.points.map((point, index) => (
                                            <li key={index} className={step >= complaintLines.length + 3 + index ? styles.visible : ''}>
                                                ✓ {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Down Arrow */}
                <div className={`${styles.downArrow} ${isEmployeeReading || isReporting || isResolved ? styles.arrowActive : ''}`}>
                    ▼
                </div>

                {/* Bottom Row: Employee Section */}
                <div className={`${styles.employeeSection} ${isEmployeeReading || isReporting || isResolved ? styles.employeeActive : ''}`}>
                    <div className={styles.employeeRow}>
                        {/* Employee Reading */}
                        <div className={styles.employeeCard}>
                            <div className={styles.employeeAvatar}>👨‍💼</div>
                            <div className={styles.employeeInfo}>
                                <h4>Employee Review</h4>
                                {isEmployeeReading && (
                                    <p className={styles.employeeStatus}>Reading AI summary...</p>
                                )}
                                {(isReporting || isResolved) && (
                                    <p className={styles.employeeStatus}>✓ Summary reviewed</p>
                                )}
                                {!isEmployeeReading && !isReporting && !isResolved && (
                                    <p className={styles.employeeWaiting}>Waiting for summary...</p>
                                )}
                            </div>
                        </div>

                        {/* Arrow */}
                        <div className={`${styles.smallArrow} ${isReporting || isResolved ? styles.arrowActive : ''}`}>→</div>

                        {/* Report to Company */}
                        <div className={`${styles.reportCard} ${isReporting || isResolved ? styles.reportActive : ''}`}>
                            <div className={styles.companyAvatar}>🏢</div>
                            <div className={styles.reportInfo}>
                                <h4>Report to Company</h4>
                                {isReporting && (
                                    <p className={styles.reportStatus}>Submitting report...</p>
                                )}
                                {isResolved && (
                                    <p className={styles.reportStatus}>✓ Report submitted</p>
                                )}
                                {!isReporting && !isResolved && (
                                    <p className={styles.reportWaiting}>Pending review...</p>
                                )}
                            </div>
                        </div>

                        {/* Arrow */}
                        <div className={`${styles.smallArrow} ${isResolved ? styles.arrowActive : ''}`}>→</div>

                        {/* Resolution */}
                        <div className={`${styles.resolveCard} ${isResolved ? styles.resolveActive : ''}`}>
                            <div className={styles.resolveAvatar}>✅</div>
                            <div className={styles.resolveInfo}>
                                <h4>Action Taken</h4>
                                {isResolved ? (
                                    <p className={styles.resolveAction}>{currentScenario.action}</p>
                                ) : (
                                    <p className={styles.resolveWaiting}>Awaiting decision...</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AiDemo;
