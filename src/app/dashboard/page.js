'use client';

import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, PieChart, Pie, Cell } from 'recharts';
import styles from './page.module.css';

export default function Dashboard() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedComment, setSelectedComment] = useState(null);

    // Feedback data - Varied comments
    const feedbackData = {
        positive: [
            { id: 'p1', author: 'Sarah M.', date: '2024-01-01', text: "I cannot express how happy I am with the customer service I received yesterday.", summary: { topic: "Customer Service", points: ["Patient rep", "Expectations exceeded"], paragraph: "High satisfaction with service." } },
            { id: 'p2', author: 'Michael T.', date: '2024-01-01', text: "The new update to your mobile app is fantastic! Interface is cleaner.", summary: { topic: "App Experience", points: ["Cleaner interface", "Faster"], paragraph: "User praises app update." } },
            { id: 'p3', author: 'Emily R.', date: '2024-01-02', text: "Thank you for the quick resolution of my billing issue.", summary: { topic: "Billing Support", points: ["24h resolution", "Credit applied"], paragraph: "Swift billing resolution." } },
            { id: 'p4', author: 'David K.', date: '2024-01-03', text: "Your training webinar was incredibly helpful.", summary: { topic: "Training Quality", points: ["Knowledgeable", "Clear"], paragraph: "Helpful training webinar." } },
            { id: 'p5', author: 'Lisa W.', date: '2024-01-03', text: "Product quality exceeded expectations! Worth every penny.", summary: { topic: "Product Quality", points: ["High quality", "Good value"], paragraph: "Product quality praise." } },
            { id: 'p6', author: 'James H.', date: '2024-01-03', text: "Delivery service has been consistently excellent.", summary: { topic: "Delivery Service", points: ["On time", "Well packaged"], paragraph: "Reliable delivery." } },
            { id: 'p7', author: 'Amanda C.', date: '2024-01-03', text: "Using service for 3 years, consistent quality amazes me.", summary: { topic: "Long-term Satisfaction", points: ["Loyal customer", "Consistent"], paragraph: "Long-term satisfaction." } },
            { id: 'p8', author: 'Robert P.', date: '2024-01-05', text: "Installation technician was professional and courteous.", summary: { topic: "Installation Service", points: ["Professional", "Clean work"], paragraph: "Praise for technician." } },
            { id: 'p9', author: 'Jennifer L.', date: '2024-01-05', text: "Visited new store, staff was welcoming and helpful.", summary: { topic: "Store Experience", points: ["Welcoming", "Easy nav"], paragraph: "Great store experience." } },
            { id: 'p10', author: 'Christopher B.', date: '2024-01-08', text: "Live chat support is phenomenal. Connected instantly.", summary: { topic: "Live Chat Support", points: ["Fast connection", "Quick fix"], paragraph: "Efficient live chat." } },
        ],
        negative: [
            { id: 'n1', author: 'Thomas G.', date: '2024-01-04', text: "Disappointed. Product received was nothing like advertised.", summary: { topic: "Product Issues", points: ["Misleading ad", "Wrong item"], paragraph: "Product didn't match ad." } },
            { id: 'n2', author: 'Patricia N.', date: '2024-01-04', text: "Customer service was terrible. Transferred 4 times.", summary: { topic: "Customer Service", points: ["Transferred 4x", "No help"], paragraph: "Poor service experience." } },
            { id: 'n3', author: 'George F.', date: '2024-01-04', text: "Website is frustrating. Takes forever to load.", summary: { topic: "Website Issues", points: ["Slow", "Crashes"], paragraph: "Website performance issues." } },
            { id: 'n4', author: 'Sandra E.', date: '2024-01-06', text: "Technician never showed up for appointment.", summary: { topic: "Appointment Issues", points: ["No-show", "Wasted time"], paragraph: "Technician no-show." } },
            { id: 'n5', author: 'William D.', date: '2024-01-06', text: "Quality has declined dramatically over the past year.", summary: { topic: "Product Quality", points: ["Decline", "Breaking fast"], paragraph: "Quality decline noted." } },
            { id: 'n6', author: 'Barbara M.', date: '2024-01-07', text: "Pricing is misleading. Hidden fees at checkout.", summary: { topic: "Pricing Issues", points: ["Hidden fees", "Misleading"], paragraph: "Unexpected fees." } },
            { id: 'n7', author: 'Richard S.', date: '2024-01-09', text: "Can't cancel subscription. On hold forever.", summary: { topic: "Subscription Issues", points: ["Cancellation hard", "Long hold"], paragraph: "Cancellation difficulty." } },
            { id: 'n8', author: 'Susan H.', date: '2024-01-09', text: "Warranty claim process is ridiculous. Ignored for 2 months.", summary: { topic: "Warranty Issues", points: ["2 month wait", "Ignored"], paragraph: "Warranty ignored." } },
            { id: 'n9', author: 'Donald J.', date: '2024-01-10', text: "Email marketing is out of control. 5 emails a day.", summary: { topic: "Email Spam", points: ["Too many emails", "Spam"], paragraph: "Excessive marketing emails." } },
            { id: 'n10', author: 'Margaret K.', date: '2024-01-11', text: "Downtown staff are rude and ignore customers.", summary: { topic: "Staff Behavior", points: ["Rude", "Digressed"], paragraph: "Rude staff reported." } },
        ],
        complaints: [
            { id: 'c1', author: 'Anthony R.', date: '2024-01-01', text: "Formal complaint: Product stopped working after 2 weeks.", summary: { topic: "Defective Product", points: ["Broken", "Refund needed"], paragraph: "Defective product complaint." } },
            { id: 'c2', author: 'Karen L.', date: '2024-01-01', text: "Unauthorized charges of $247.50 on my account.", summary: { topic: "Billing Fraud", points: ["Unauthorized charge", "Fraud"], paragraph: "Billing fraud complaint." } },
            { id: 'c3', author: 'Steven W.', date: '2024-01-02', text: "Service contract violation. No same-day response.", summary: { topic: "Contract Breach", points: ["Breach", "Late response"], paragraph: "Contract violation." } },
            { id: 'c4', author: 'Nancy A.', date: '2024-01-02', text: "Technician damaged my hardwood floors.", summary: { topic: "Property Damage", points: ["Damaged floor", "Negligence"], paragraph: "Property damage complaint." } },
            { id: 'c5', author: 'Mark Z.', date: '2024-01-02', text: "Account wrongly suspended without notice.", summary: { topic: "Account Issues", points: ["Suspension", "Error"], paragraph: "Wrongful suspension." } },
            { id: 'c6', author: 'Linda C.', date: '2024-01-05', text: "Third complaint about missing refund.", summary: { topic: "Missing Refund", points: ["No refund", "3rd attempt"], paragraph: "Refund not received." } },
            { id: 'c7', author: 'John Y.', date: '2024-01-07', text: "Data privacy violation. Info shared without consent.", summary: { topic: "Privacy Violation", points: ["Data leak", "No consent"], paragraph: "Privacy violation." } },
            { id: 'c8', author: 'Mary U.', date: '2024-01-07', text: "Bait-and-switch pricing. Billed higher than quote.", summary: { topic: "Pricing Fraud", points: ["Overcharged", "Fraud"], paragraph: "Pricing discrepancy." } },
            { id: 'c9', author: 'Paul I.', date: '2024-01-08', text: "Device overheated and caused burns. Safety hazard.", summary: { topic: "Safety Hazard", points: ["Burns", "Overheating"], paragraph: "Safety hazard reported." } },
            { id: 'c10', author: 'Helen O.', date: '2024-01-10', text: "Discriminatory behavior by staff against elderly mother.", summary: { topic: "Discrimination", points: ["Discrimination", "Rude"], paragraph: "Discrimination complaint." } },
        ],
    };

    const activeEmployees = [
        { id: 1, name: "Sarah Jenkins", role: "Customer Support Lead", contact: "+1 (555) 123-4567", company: "TechSupport Inc.", status: "Online" },
        { id: 2, name: "Michael Chen", role: "Technical Specialist", contact: "+1 (555) 234-5678", company: "TechSupport Inc.", status: "Online" },
        { id: 3, name: "David Rodriguez", role: "Billing Coordinator", contact: "+1 (555) 345-6789", company: "FinancePro Solutions", status: "Away" },
        { id: 4, name: "Emily Watson", role: "Escalation Manager", contact: "+1 (555) 456-7890", company: "ClientCare Global", status: "Online" },
    ];

    // Chart Data - Single Flattened Array for Sequential Line
    const chartData = useMemo(() => {
        const all = [
            ...feedbackData.positive.map(i => ({ ...i, type: 'positive', value: 3 })),
            ...feedbackData.negative.map(i => ({ ...i, type: 'negative', value: 2 })),
            ...feedbackData.complaints.map(i => ({ ...i, type: 'complaint', value: 1 })),
        ];

        // Sort by Date, then ID for stable sequence
        return all.sort((a, b) => {
            const dateDiff = new Date(a.date) - new Date(b.date);
            if (dateDiff !== 0) return dateDiff;
            return a.id.localeCompare(b.id);
        });
    }, []);

    const topicData = useMemo(() => {
        const topics = {};
        [...feedbackData.positive, ...feedbackData.negative, ...feedbackData.complaints].forEach(item => {
            const t = item.summary.topic;
            topics[t] = (topics[t] || 0) + 1;
        });
        return Object.entries(topics).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([n, v]) => ({ name: n, value: v }));
    }, []);

    const TOPIC_COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

    // Simple Custom Dot that sits on the line
    const CustomDot = (props) => {
        const { cx, cy, payload } = props;
        const colors = { positive: '#22c55e', negative: '#ef4444', complaint: '#f59e0b' };

        return (
            <circle
                cx={cx}
                cy={cy}
                r={5}
                fill={colors[payload.type]}
                stroke="#fff"
                strokeWidth={1.5}
                style={{ cursor: 'pointer' }}
            />
        );
    };

    const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, name }) => {
        const RADIAN = Math.PI / 180;
        const radius = outerRadius * 1.25;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);
        return <text x={x} y={y} fill="#374151" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" style={{ fontSize: '11px', fontWeight: '600' }}>{name}</text>;
    };

    const stats = {
        total: 30,
        positive: feedbackData.positive.length,
        negative: feedbackData.negative.length,
        complaints: feedbackData.complaints.length,
    };

    const getFilteredData = () => {
        let d = [];
        if (activeFilter === 'all') d = [...feedbackData.positive.map(i => ({ ...i, type: 'positive' })), ...feedbackData.negative.map(i => ({ ...i, type: 'negative' })), ...feedbackData.complaints.map(i => ({ ...i, type: 'complaint' }))];
        else if (activeFilter === 'positive') d = feedbackData.positive.map(i => ({ ...i, type: 'positive' }));
        else if (activeFilter === 'negative') d = feedbackData.negative.map(i => ({ ...i, type: 'negative' }));
        else d = feedbackData.complaints.map(i => ({ ...i, type: 'complaint' }));
        return d.sort((a, b) => new Date(b.date) - new Date(a.date));
    };

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            const colors = { positive: '#22c55e', negative: '#ef4444', complaint: '#f59e0b' };
            const typeLabel = data.type.charAt(0).toUpperCase() + data.type.slice(1);
            return (
                <div className={styles.customTooltip}>
                    <p className={styles.tooltipDate}>{data.date}</p>
                    <p style={{ color: colors[data.type], fontWeight: '600', marginBottom: '0.25rem' }}>• {typeLabel}</p>
                    <p className={styles.tooltipAuthor} style={{ fontSize: '0.85rem', color: '#4b5563' }}>By {data.author}</p>
                    <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.25rem' }}>"{data.summary.topic}"</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className={styles.container}>
            <section className={styles.dashboardHeader}>
                <h1>Feedback Dashboard</h1>
                <p>Monitor and analyze customer feedback in real-time</p>
            </section>

            <section className={styles.chartsFullSection}>
                <div className={styles.chartBoxFull}>
                    <h2>Feedback Sentiment Stream</h2>
                    <p className={styles.chartSubtitle}>Sequential timeline of all feedback interactions</p>
                    <div className={styles.chartLegend}>
                        <span className={styles.legendItem}><span className={styles.legendDot} style={{ background: '#22c55e' }}></span> Positive</span>
                        <span className={styles.legendItem}><span className={styles.legendDot} style={{ background: '#ef4444' }}></span> Negative</span>
                        <span className={styles.legendItem}><span className={styles.legendDot} style={{ background: '#f59e0b' }}></span> Complaints</span>
                    </div>
                    <div className={styles.chartContainerWide}>
                        <ResponsiveContainer width="100%" height={280}>
                            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e5e7eb" />
                                <XAxis
                                    dataKey="date"
                                    tickFormatter={(value) => `${new Date(value).getMonth() + 1}/${new Date(value).getDate()}`}
                                    tick={{ fontSize: 11, fill: '#6b7280' }}
                                    interval="preserveStartEnd"
                                    minTickGap={30}
                                />
                                <YAxis
                                    domain={[0.5, 3.5]}
                                    ticks={[1, 2, 3]}
                                    tickFormatter={(val) => val === 1 ? 'Complaint' : val === 2 ? 'Negative' : val === 3 ? 'Positive' : ''}
                                    tick={{ fontSize: 12, fill: '#4b5563', fontWeight: 500 }}
                                    width={70}
                                />
                                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#9ca3af', strokeWidth: 1, strokeDasharray: '4 4' }} />
                                {/* Soft background zones */}
                                <ReferenceLine y={3} stroke="#22c55e" strokeDasharray="3 3" strokeOpacity={0.1} />
                                <ReferenceLine y={2} stroke="#ef4444" strokeDasharray="3 3" strokeOpacity={0.1} />
                                <ReferenceLine y={1} stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity={0.1} />

                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#94a3b8"
                                    strokeWidth={2}
                                    dot={<CustomDot />}
                                    activeDot={(props) => <circle cx={props.cx} cy={props.cy} r={8} fill="#6b7280" stroke="#fff" strokeWidth={2} />}
                                    animationDuration={1000}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className={styles.chartBoxFull}>
                    <h2>Topic Distribution</h2>
                    <div className={styles.pieChartContainer}>
                        <ResponsiveContainer width="100%" height={340}>
                            <PieChart margin={{ top: 30, bottom: 30 }}>
                                <Pie
                                    data={topicData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value"
                                    label={renderCustomLabel}
                                >
                                    {topicData.map((entry, index) => <Cell key={`cell-${index}`} fill={TOPIC_COLORS[index % TOPIC_COLORS.length]} />)}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>

            <section className={styles.statsSection}>
                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <div className={styles.statIcon}>📊</div>
                        <div className={styles.statInfo}><span className={styles.statNumber}>{stats.total}</span><span className={styles.statLabel}>Total</span></div>
                    </div>
                    <div className={`${styles.statCard} ${styles.positiveCard}`}><div className={styles.statIcon}>👍</div><div className={styles.statInfo}><span className={styles.statNumber}>{stats.positive}</span><span className={styles.statLabel}>Positive</span></div></div>
                    <div className={`${styles.statCard} ${styles.negativeCard}`}><div className={styles.statIcon}>👎</div><div className={styles.statInfo}><span className={styles.statNumber}>{stats.negative}</span><span className={styles.statLabel}>Negative</span></div></div>
                    <div className={`${styles.statCard} ${styles.complaintsCard}`}><div className={styles.statIcon}>⚠️</div><div className={styles.statInfo}><span className={styles.statNumber}>{stats.complaints}</span><span className={styles.statLabel}>Complaints</span></div></div>
                </div>
            </section>

            <section className={styles.mainContentSection}>
                <div className={styles.sideBySideLayout}>
                    <div className={styles.contentBox}>
                        <div className={styles.filterBar}>
                            {['all', 'positive', 'negative', 'complaints'].map(f => (
                                <button key={f} className={`${styles.filterBtn} ${activeFilter === f ? styles.activeFilter : ''} ${styles[f + 'Btn']}`} onClick={() => { setActiveFilter(f); setSelectedComment(null); }}>{f.charAt(0).toUpperCase() + f.slice(1)}</button>
                            ))}
                        </div>
                        <div className={styles.commentsContainer}>
                            <h3>Feedback List ({getFilteredData().length})</h3>
                            <div className={styles.commentsList}>
                                {getFilteredData().map((item) => (
                                    <div key={item.id} className={`${styles.commentCard} ${styles[item.type]} ${selectedComment?.id === item.id ? styles.selected : ''}`} onClick={() => setSelectedComment(item)}>
                                        <div className={styles.commentHeader}>
                                            <span className={styles.commentAuthor}>{item.author}</span>
                                            <span className={styles.commentDate}>{item.date}</span>
                                            <span className={`${styles.commentBadge} ${styles[item.type + 'Badge']}`}>{item.type}</span>
                                        </div>
                                        <p className={styles.commentText}>{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className={`${styles.summaryBox} ${selectedComment ? styles.summaryVisible : ''}`}>
                        <div className={styles.summaryHeader}>
                            <div className={styles.aiLogo}><span>🤖</span><span className={styles.aiLabel}>AI Summary</span></div>
                            {selectedComment && <button className={styles.closeBtn} onClick={() => setSelectedComment(null)}>×</button>}
                        </div>
                        {selectedComment ? (
                            <div className={styles.summaryContent}>
                                <div className={styles.summaryParagraph}><p>{selectedComment.summary.paragraph}</p></div>
                                <div className={styles.topicSection}><span className={styles.topicLabel}>Topic:</span><span className={styles.topicValue}>{selectedComment.summary.topic}</span></div>
                                <div className={styles.pointsSection}><span className={styles.pointsLabel}>Keys:</span><ul>{selectedComment.summary.points.map((p, i) => <li key={i}>✓ {p}</li>)}</ul></div>
                            </div>
                        ) : (<div className={styles.summaryPlaceholder}><p>👈 Select a comment</p></div>)}
                    </div>
                </div>
            </section>

            <section className={styles.employeeSectionContainer}>
                <div className={styles.employeeBox}>
                    <h2>Active Employees</h2>
                    <div className={styles.employeeGrid}>
                        {activeEmployees.map(emp => (
                            <div key={emp.id} className={styles.employeeCard}>
                                <div className={styles.employeeAvatar}>{emp.name.charAt(0)}</div>
                                <div className={styles.employeeInfo}>
                                    <h3>{emp.name}</h3>
                                    <p className={styles.employeeRole}>{emp.role}</p>
                                    <div className={styles.employeeMeta}>
                                        <span>📞 {emp.contact}</span>
                                        <span>🏢 {emp.company}</span>
                                    </div>
                                </div>
                                <div className={styles.employeeStatus}>
                                    <span className={styles.statusDot}></span> {emp.status}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
