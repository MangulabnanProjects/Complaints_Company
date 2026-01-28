'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './page.module.css';

export default function ReportPage() {
    // Initial dummy data for recent callers
    const [recentCallers, setRecentCallers] = useState([
        { id: 1, phone: "+1 (555) 010-9988", time: "2 mins ago" },
        { id: 2, phone: "+1 (555) 012-3456", time: "15 mins ago" },
        { id: 3, phone: "+1 (555) 019-8765", time: "42 mins ago" },
        { id: 4, phone: "+1 (555) 011-2233", time: "1 hour ago" },
        { id: 5, phone: "+1 (555) 018-7766", time: "3 hours ago" },
        { id: 6, phone: "+1 (555) 014-5544", time: "Yesterday" },
        { id: 7, phone: "+1 (555) 016-9911", time: "Yesterday" },
        { id: 8, phone: "+1 (555) 013-4422", time: "2 days ago" },
        { id: 9, phone: "+1 (555) 017-8855", time: "3 days ago" },
        { id: 10, phone: "+1 (555) 015-3377", time: "4 days ago" },
    ]);

    const [duration, setDuration] = useState(0);
    const [activeCall, setActiveCall] = useState({
        phone: "+1 (555) 019-2834",
        location: "Texas, USA"
    });
    const [isTransitioning, setIsTransitioning] = useState(false);

    // Employee History Dummy Data
    const [employeeCalls] = useState([
        { id: 101, phone: "+1 (212) 555-4089", duration: "04:12", status: "Resolved" },
        { id: 102, phone: "+1 (310) 555-9271", duration: "12:05", status: "Escalated" },
        { id: 103, phone: "+1 (415) 555-1133", duration: "08:45", status: "Resolved" },
        { id: 104, phone: "+1 (206) 555-7762", duration: "02:30", status: "Callback" },
        { id: 105, phone: "+1 (305) 555-3398", duration: "15:20", status: "Resolved" }
    ]);

    // --- Conversation & Topic State ---
    const [topicIndex, setTopicIndex] = useState(0);
    const [isConversationActive, setIsConversationActive] = useState(true);
    const [showSummary, setShowSummary] = useState(false);
    const [isMuted, setIsMuted] = useState(false); // New Mute State

    const [customerTranscript, setCustomerTranscript] = useState([]);
    const [employeeTranscript, setEmployeeTranscript] = useState([]);
    const [currentSpeaker, setCurrentSpeaker] = useState(null);

    // Refs for scrolling containers
    const customerContainerRef = useRef(null);
    const employeeContainerRef = useRef(null);
    // Keep end refs for now if needed or remove them. scrollTop doesn't need end refs.
    // I will remove customerEndRef/employeeEndRef usages and replace with container refs.

    // 5 Topics Data with Bullet Points
    const topics = [
        {
            title: "Delayed Order & Poor Support",
            points: [
                "Order #45892 not delivered (2+ weeks)",
                "Support calls failed (45+ min wait)",
                "Customer requesting full refund"
            ],
            flow: [
                { speaker: 'customer', text: "Hello, I'm having trouble with my recent internet bill." },
                { speaker: 'employee', text: "I can certainly look into that for you. May I have your account number?" },
                { speaker: 'customer', text: "Sure, it's 8899-22-11. It shows a charge I don't recognize." },
                { speaker: 'employee', text: "Thank you. Let me pull up your transaction history..." },
                { speaker: 'employee', text: "Okay, I see the charge from Jan 15th." },
                { speaker: 'customer', text: "Yes, that's the one. I was told that service was free!" },
                { speaker: 'employee', text: "I apologize. It looks like a promotional period ended." },
                { speaker: 'customer', text: "That was never communicated to me. This is very frustrating." },
                { speaker: 'employee', text: "I understand. Since you weren't notified, I can waive this fee." },
                { speaker: 'customer', text: "Really? That would be great. Thank you." },
                { speaker: 'employee', text: "I've processed the credit. Is there anything else?" },
                { speaker: 'customer', text: "No, that's all. I appreciate your help." },
            ]
        },
        {
            title: "Technical Issue - Router Reset",
            points: [
                "Slow speeds confirmed by diagnostics",
                "Router indicated sync error (red light)",
                "Reset successful, restored connectivity"
            ],
            flow: [
                { speaker: 'customer', text: "My internet has been incredibly slow all morning." },
                { speaker: 'employee', text: "I'm sorry to hear that. Let's run some diagnostics." },
                { speaker: 'customer', text: "I can barely load my email." },
                { speaker: 'employee', text: "I see a signal latency. Can you check your router lights?" },
                { speaker: 'customer', text: "The power light is blinking red." },
                { speaker: 'employee', text: "Okay, that indicates a sync error. Please hold the reset button for 10 seconds." },
                { speaker: 'customer', text: "Done. It's flashing green now." },
                { speaker: 'employee', text: "Great, that means it's reconnecting. Give it a moment." },
                { speaker: 'customer', text: "Oh! It's solid green now. My email loaded." },
                { speaker: 'employee', text: "Perfect. It looks like the reset cleared the error." },
            ]
        },
        {
            title: "Service Upgrade Request",
            points: [
                "Customer requested higher upload speeds",
                "Fiber 1000 plan recommended",
                "Upgrade successful, +$10/mo"
            ],
            flow: [
                { speaker: 'customer', text: "I'm starting a new job and need faster upload speeds." },
                { speaker: 'employee', text: "Congratulations on the new job! What speeds are you looking for?" },
                { speaker: 'customer', text: "Ideally something over 500 Mbps upload." },
                { speaker: 'employee', text: "Our Fiber 1000 plan offers symmetrical 1 Gbps speeds." },
                { speaker: 'customer', text: "That sounds perfect. How much is it?" },
                { speaker: 'employee', text: "It's $89.99/mo, just $10 more than your current plan." },
                { speaker: 'customer', text: "That's worth it. Let's do it." },
                { speaker: 'employee', text: "Excellent choice. I am upgrading your account now." },
            ]
        },
        {
            title: "Mock Cancellation & Retention",
            points: [
                "Customer moving out of current area",
                "Transfer available at new location",
                "Wait fees waived for loyalty"
            ],
            flow: [
                { speaker: 'customer', text: "I need to cancel my service. I'm moving next week." },
                { speaker: 'employee', text: "I can help with that. Are you moving out of our coverage area?" },
                { speaker: 'customer', text: "I'm not sure. I'm moving to the downtown district." },
                { speaker: 'employee', text: "We actually have excellent coverage there. Would you like to transfer?" },
                { speaker: 'customer', text: "Does it cost anything to transfer?" },
                { speaker: 'employee', text: "No, transfers are free and you keep your current rate." },
                { speaker: 'customer', text: "Oh, well that's much easier than finding a new provider." },
                { speaker: 'employee', text: "I agree! Let's get that scheduled for your move-in date." },
            ]
        },
        {
            title: "Mock Cancellation & Retention",
            points: [
                "Customer moving out of current area",
                "Transfer available at new location",
                "Wait fees waived for loyalty"
            ],
            flow: [
                { speaker: 'customer', text: "I need to cancel my service. I'm moving next week." },
                { speaker: 'employee', text: "I can help with that. Are you moving out of our coverage area?" },
                { speaker: 'customer', text: "I'm not sure. I'm moving to the downtown district." },
                { speaker: 'employee', text: "We actually have excellent coverage there. Would you like to transfer?" },
                { speaker: 'customer', text: "Does it cost anything to transfer?" },
                { speaker: 'employee', text: "No, transfers are free and you keep your current rate." },
                { speaker: 'customer', text: "Oh, well that's much easier than finding a new provider." },
                { speaker: 'employee', text: "I agree! Let's get that scheduled for your move-in date." },
            ]
        },
        {
            title: "Mobile Bundle Inquiry",
            points: [
                "Inquiry about 5G mobile options",
                "$20/mo bundle discount applied",
                "Information brochure emailed"
            ],
            flow: [
                { speaker: 'customer', text: "Do you guys offer mobile phone plans?" },
                { speaker: 'employee', text: "Yes we do! We have some great unlimited data options." },
                { speaker: 'customer', text: "I'm paying too much with my current carrier." },
                { speaker: 'employee', text: "Since you have internet with us, you get a $20/mo discount." },
                { speaker: 'customer', text: "Wow, that's a big saving. What about coverage?" },
                { speaker: 'employee', text: "We use the nation's largest 5G network. Coverage is excellent." },
                { speaker: 'customer', text: "Can you send me the details?" },
                { speaker: 'employee', text: "Absolutely, I'm emailing you a brochure right now." },
            ]
        }
    ];

    // Auto-scroll (Fixed behavior to avoid page jump using scrollTop)
    useEffect(() => {
        if (customerContainerRef.current) {
            const { scrollHeight, clientHeight } = customerContainerRef.current;
            // Only scroll if content overflows
            if (scrollHeight > clientHeight) {
                customerContainerRef.current.scrollTo({ top: scrollHeight, behavior: 'smooth' });
            }
        }
    }, [customerTranscript]);

    useEffect(() => {
        if (employeeContainerRef.current) {
            const { scrollHeight, clientHeight } = employeeContainerRef.current;
            if (scrollHeight > clientHeight) {
                employeeContainerRef.current.scrollTo({ top: scrollHeight, behavior: 'smooth' });
            }
        }
    }, [employeeTranscript]);

    useEffect(() => {
        if (!isConversationActive || isMuted) return; // Pause timer if muted

        const timer = setInterval(() => {
            setDuration(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [isConversationActive, isMuted]);

    // Conversation Simulation Engine
    useEffect(() => {
        if (!isConversationActive || showSummary || isMuted) return; // Pause transcript if muted

        const currentScenario = topics[topicIndex];
        // We need a ref or external counter to track progress in interval if we don't want to re-bind
        // But re-binding is fine for small apps.
        // Better: use a local let inside useEffect is tricky due to re-renders.
        // Let's rely on transcript length to determine current step.

        // Actually, we need to track the current line index properly. 
        // Since we are adding to transcript, we can use transcript lengths.
        const currentLineIndex = customerTranscript.length + employeeTranscript.length;

        const interval = setInterval(() => {
            if (currentLineIndex >= currentScenario.flow.length) {
                // SCRIPT FINISHED NATURALLY -> Show Summary
                clearInterval(interval);
                handleAutoFinish();
                return;
            }

            const line = currentScenario.flow[currentLineIndex];
            setCurrentSpeaker(line.speaker);

            if (line.speaker === 'customer') {
                setCustomerTranscript(prev => [...prev, line.text]);
            } else {
                setEmployeeTranscript(prev => [...prev, line.text]);
            }
        }, 2200); // 2.2s per message

        return () => clearInterval(interval);
    }, [topicIndex, isConversationActive, showSummary, isMuted, customerTranscript.length, employeeTranscript.length]);

    const handleAutoFinish = () => {
        setIsConversationActive(false);
        setShowSummary(true);
        setCurrentSpeaker(null);

        // Wait then next topic
        setTimeout(() => {
            handleNextTopic();
        }, 6000);
    };

    const handleManualEndCall = () => {
        // Manual End -> Skip Summary, Next Topic Immediately
        handleNextTopic();
    };

    const handleNextTopic = () => {
        setIsTransitioning(true);
        setShowSummary(false); // Ensure summary is hidden

        // Next Topic
        const nextIndex = (topicIndex + 1) % topics.length;
        setTopicIndex(nextIndex);

        // Reset Logic
        setCustomerTranscript([]);
        setEmployeeTranscript([]);
        setDuration(0);
        setIsConversationActive(true);

        setTimeout(() => {
            setIsTransitioning(false);
        }, 500);
    };

    const handleToggleMute = () => {
        setIsMuted(prev => !prev);
    };

    // Standard Report Page Handlers
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleDelete = (id) => {
        setRecentCallers(prev => prev.filter(c => c.id !== id));
    };

    const handleCall = (phone) => {
        alert(`Calling ${phone}...`);
    };

    // This is the TOP Active Call box "End Call" - linking it to transcript logic
    const handleMainEndCall = () => {
        handleManualEndCall();
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Call Report Center</h1>
                <p>Manage recent interactions and monitor active calls</p>
            </header>

            <div className={styles.reportContent}>

                {/* Live Conversation Visualizer (Moved to Top) */}
                <section className={styles.bottomSection} style={{ marginTop: 0, marginBottom: '2rem' }}>
                    <div className={styles.conversationBox}>

                        {/* Customer Transcript (Top Half) */}
                        <div
                            className={`${styles.participantSection} ${styles.customerSection} ${currentSpeaker === 'customer' && !isMuted ? styles.activeSpeaker : ''}`}>
                            <span className={styles.speakerLabel}>User / Customer</span>
                            {customerTranscript.map((line, idx) => (
                                <p key={idx} className={styles.dialogueText}>
                                    "{line}"
                                </p>
                            ))}
                        </div>

                        {/* Employee Transcript (Bottom Half) */}
                        <div
                            className={`${styles.participantSection} ${styles.employeeSection} ${currentSpeaker === 'employee' && !isMuted ? styles.activeSpeaker : ''}`}>
                            <span className={styles.speakerLabel}>Employee / Agent</span>
                            {employeeTranscript.map((line, idx) => (
                                <p key={idx} className={styles.dialogueText}>
                                    "{line}"
                                </p>
                            ))}
                        </div>

                        {/* Controls Footer (Separate Box) */}
                        <div className={`${styles.controlsDeck} ${showSummary ? styles.hideControls : ''}`}>
                            <button
                                className={styles.controlRoundBtn}
                                style={{ background: isMuted ? '#cbd5e1' : '#f1f5f9' }}
                                title={isMuted ? "Unmute Transcription" : "Mute Transcription"}
                                onClick={handleToggleMute}
                            >
                                {isMuted ? '🔇' : '🎙️'}
                            </button>
                            <button
                                className={`${styles.controlRoundBtn} ${styles.endFloatBtn}`}
                                title="End Call"
                                onClick={handleManualEndCall}
                            >
                                📞
                            </button>
                        </div>

                        {/* SEPARATED AI SUMMARY BOX (Dark Green Theme) - Always Visible */}
                        <div className={styles.aiSummaryBox}>
                            <div className={styles.aiHeaderTitle}>
                                <span>AI Analysis Engine</span>
                                {isConversationActive && <span style={{ fontSize: '0.7rem', color: '#4ade80', marginLeft: '0.5rem', border: '1px solid #4ade80', padding: '2px 6px', borderRadius: '4px' }}>LIVE PROCESSING</span>}
                            </div>

                            {showSummary ? (
                                <>
                                    <div className={styles.topicContainer}>
                                        <span className={styles.topicLabel}>Topic Detected:</span>
                                        <h3 className={styles.topicValue}>
                                            {topics[topicIndex].title}
                                        </h3>
                                    </div>

                                    <div className={styles.summaryPointsList}>
                                        {topics[topicIndex].points.map((point, index) => (
                                            <div key={index} className={styles.summaryPoint}>
                                                <span className={styles.checkIcon}>✓</span>
                                                <span>{point}</span>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', opacity: 0.6 }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🎧</div>
                                    <p style={{ color: '#a7f3d0', fontSize: '1.1rem' }}>Listening to conversation...</p>
                                    <p style={{ fontSize: '0.9rem' }}>Analysis will appear here when topic concludes.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                <div className={styles.grid}>
                    {/* Left Side: Recent Callers */}
                    <section className={styles.recentCallersSection}>
                        <div className={styles.recentCallersBox}>
                            <h2 className={styles.sectionTitle}>
                                Recent Callers ({recentCallers.length})
                            </h2>
                            <div className={styles.callerList}>
                                {recentCallers.length > 0 ? (
                                    recentCallers.map(caller => (
                                        <div key={caller.id} className={styles.callerCard}>
                                            <div className={styles.callerButtons}>
                                                <button
                                                    className={`${styles.actionBtn} ${styles.callBtn}`}
                                                    onClick={() => handleCall(caller.phone)}
                                                    title="Call Again"
                                                >
                                                    📞 Call
                                                </button>
                                                <button
                                                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                                                    onClick={() => handleDelete(caller.id)}
                                                    title="Remove from history"
                                                >
                                                    🗑️ Delete
                                                </button>
                                            </div>
                                            <div className={styles.callerInfo}>
                                                <span className={styles.phoneNumber}>{caller.phone}</span>
                                                <span className={styles.callTime}>{caller.time}</span>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No recent calls found.</p>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* Switch to Flex Column using 'activeCallerColumn' class for stacking items */}
                    <section className={styles.activeCallerColumn}>
                        <div className={`${styles.activeCallBox} ${isTransitioning ? styles.callRefreshed : ''}`}>
                            <div className={styles.activeStatus}>
                                <div className={styles.statusBadge}>
                                    <span className={styles.pulseDot}></span>
                                    {isConversationActive ? 'Active Call' : 'Call Ended'}
                                </div>
                            </div>

                            <div className={styles.customerProfile}>
                                <div className={styles.avatarLarge}>
                                    👤
                                </div>
                                <div className={styles.customerDetails}>
                                    <h2 className={styles.customerName}>{activeCall.phone}</h2>
                                    <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{activeCall.location}</p>
                                </div>
                                <div className={styles.callDuration}>
                                    {formatTime(duration)}
                                </div>

                                {/* Controls Container (Rounded Box) */}
                                <div className={styles.controlsContainer}>
                                    <button
                                        className={`${styles.controlRoundBtn} ${styles.muteFloatBtn}`}
                                        title="Mute"
                                        onClick={handleToggleMute}
                                    >
                                        {isMuted ? '🔇' : '🎙️'}
                                    </button>
                                    <button className={`${styles.controlRoundBtn} ${styles.muteFloatBtn}`} title="Keypad">⌨️</button>
                                    <button
                                        className={`${styles.controlRoundBtn} ${styles.endFloatBtn}`}
                                        title="End Call"
                                        onClick={handleMainEndCall}
                                    >
                                        📞
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Recent Answered Calls Box */}
                        <div className={styles.employeeHistoryBox}>
                            <div className={styles.historyTitle}>
                                <span>Answered Today</span>
                                <span style={{ fontSize: '0.8rem', color: '#166534', background: '#dcfce7', padding: '0.1rem 0.5rem', borderRadius: '10px' }}>5 Calls</span>
                            </div>
                            <div className={styles.historyList}>
                                {employeeCalls.map(call => (
                                    <div key={call.id} className={styles.historyItem}>
                                        <span className={styles.historyPhone}>{call.phone}</span>
                                        <span className={styles.historyDuration}>{call.duration}</span>
                                        <span className={styles.historyStatus}>{call.status}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>

            </div>
        </div>
    );
}
