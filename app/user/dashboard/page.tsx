"use client";

import Link from 'next/link';
import React, { useState, useEffect } from 'react';

// --- STYLES ---
const styles = {
    page: { fontFamily: "'Segoe UI', Roboto, sans-serif", backgroundColor: '#f4f7f6', color: '#2d3436', margin: 0 },
    nav: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '20px 5%', 
        backgroundColor: '#fff', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)', 
        position: 'sticky' as 'sticky', 
        top: 0, 
        zIndex: 1000 
    },
    logo: { fontSize: '1.5rem', fontWeight: 'bold', color: '#2d6a4f', textDecoration: 'none' },
    navLinks: { display: 'flex', gap: '50px', alignItems: 'center' }, // 50px SPACE
    navItem: { textDecoration: 'none', color: '#2d3436', fontWeight: '500' },

    hero: { 
        height: '80vh', 
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2000")', 
        backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', flexDirection: 'column' as 'column', 
        justifyContent: 'center', alignItems: 'center', color: '#fff', textAlign: 'center' as 'center', padding: '0 20px' 
    },
    section: { padding: '80px 10%' },
    title: { fontSize: '2.5rem', color: '#1b4332', marginBottom: '20px' },
    
    cardGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', marginTop: '40px' },
    card: { 
        backgroundColor: '#fff', 
        padding: '0 0 30px 0', // Remove top padding for image
        borderRadius: '20px', 
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)', 
        textAlign: 'center' as 'center',
        display: 'flex',
        flexDirection: 'column' as 'column',
        justifyContent: 'space-between',
        height: '450px', // Slightly taller to fit images
        transition: '0.3s',
        overflow: 'hidden'
    },
    cardImg: { width: '100%', height: '180px', objectFit: 'cover' as 'cover' },
    cardContent: { padding: '0 25px' },

    emergencySection: { 
        backgroundColor: '#fff', 
        borderRadius: '25px', 
        padding: '40px', 
        boxShadow: '0 10px 30px rgba(0,0,0,0.08)', 
        marginTop: '40px', 
        border: '1px solid #ffe8e6' 
    },
    externalLinkBox: {
        display: 'flex', 
        alignItems: 'center', 
        gap: '20px', 
        backgroundColor: '#fdf2f2', 
        padding: '20px', 
        borderRadius: '15px', 
        marginBottom: '15px', 
        textDecoration: 'none',
        color: '#2d3436', 
        transition: '0.3s'
    },
    externalLogo: { width: '50px', height: '50px', objectFit: 'contain' as 'contain' },

    btn: { padding: '12px 30px', backgroundColor: '#2d6a4f', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' as 'bold', transition: '0.3s' },
    sideImg: { width: '100%', maxWidth: '550px', borderRadius: '20px', boxShadow: '0 15px 30px rgba(0,0,0,0.2)' },
    statusBadge: { padding: '5px 12px', borderRadius: '20px', fontSize: '0.8rem', backgroundColor: '#e1eedd', color: '#1b4332', fontWeight: 'bold' as 'bold' },
    infoBlock: { display: 'flex', alignItems: 'center', gap: '40px' }
};

export default function UserDashboard() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost/eco-backend/user/user_dashboard.php')
            .then(res => res.json())
            .then(data => {
                setReports(data.reports || []);
                setLoading(false);
            })
            .catch(err => {
                console.error("Backend connection failed:", err);
                setLoading(false);
            });
    }, []);

    return (
        <div style={styles.page}>
        

            <header style={styles.hero}>
                <h1 style={{ fontSize: '4.5rem', marginBottom: '10px' }}>Welcome, Protector</h1>
                <p style={{ fontSize: '1.4rem', maxWidth: '800px' }}>
                    Securing a sustainable future through vigilance and community action.
                </p>
                <div style={{ marginTop: '30px' }}>
                    <button style={styles.btn} onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}>View Dashboard</button>
                </div>
            </header>

            <section style={styles.section}>
                <h2 style={{ ...styles.title, textAlign: 'center' }}>Take Action Today</h2>
                <div style={styles.cardGrid}>
                    
                    {/* REPORT CARD */}
                    <Link href="/user/report" style={{ textDecoration: 'none' }}>
                        <div style={styles.card} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800" style={styles.cardImg} alt="Reporting" />
                            <div style={styles.cardContent}>
                                <h3>Incident Reporting</h3>
                                <p style={{color: '#666', fontSize: '0.9rem'}}>Submit verified evidence of animal cruelty or environmental violations.</p>
                            </div>
                            <button style={styles.btn}>File Report</button>
                        </div>
                    </Link>

                    {/* EVENT CARD */}
                    <Link href="/user/eventorg" style={{ textDecoration: 'none' }}>
                        <div style={styles.card} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800" style={styles.cardImg} alt="Planting" />
                            <div style={styles.cardContent}>
                                <h3>Plantation Drives</h3>
                                <p style={{color: '#666', fontSize: '0.9rem'}}>Coordinate community efforts to restore local green canopies.</p>
                            </div>
                            <button style={styles.btn}>Organize Drive</button>
                        </div>
                    </Link>

                    {/* KNOWLEDGE CARD */}
                    <Link href="/user/knowlwdge" style={{ textDecoration: 'none' }}>
                        <div style={styles.card} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800" style={styles.cardImg} alt="Knowledge" />
                            <div style={styles.cardContent}>
                                <h3>Knowledge Hub</h3>
                                <p style={{color: '#666', fontSize: '0.9rem'}}>Access educational resources and legal guidelines for protection.</p>
                            </div>
                            <button style={styles.btn}>Access Library</button>
                        </div>
                    </Link>

                </div>

                <div style={styles.emergencySection}>
                    <h3 style={{ color: '#cf1322', marginTop: 0 }}>⚠️ Emergency External Reporting</h3>
                    <p style={{ color: '#434343', marginBottom: '25px' }}>If immediate intervention is required, use these official portals:</p>
                    
                    <a href="https://www.peta.org/about-peta/contact-peta/report-cruelty/" target="_blank" style={styles.externalLinkBox}>
                        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/c/c6/PETA_logo.svg/1200px-PETA_logo.svg.png" alt="PETA" style={styles.externalLogo} />
                        <div>
                            <strong style={{display: 'block'}}>PETA Global</strong>
                            <span style={{fontSize: '0.9rem', color: '#666'}}>International cruelty response ↗</span>
                        </div>
                    </a>

                    <a href="https://forests.gujarat.gov.in/contacts.htm" target="_blank" style={styles.externalLinkBox}>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/800px-Emblem_of_India.svg.png" alt="Gujarat Forest" style={styles.externalLogo} />
                        <div>
                            <strong style={{display: 'block'}}>Gujarat Forest Department</strong>
                            <span style={{fontSize: '0.9rem', color: '#666'}}>State Forest Authority contacts ↗</span>
                        </div>
                    </a>
                </div>
            </section>

            {/* Rest of your Education and Activity sections as per original... */}
            <section style={{ ...styles.section, backgroundColor: '#fff' }}>
                <div style={styles.infoBlock}>
                    <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800" style={styles.sideImg} alt="Impact" />
                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <h2 style={styles.title}>Education & Impact</h2>
                        <p style={{ fontSize: '1.1rem', color: '#636e72' }}>
                            Our Education Module provides insights into ecological restoration and animal first aid.
                        </p>
                        <Link href="/education">
                            <button style={{ ...styles.btn, backgroundColor: '#1b4332', marginTop: '20px' }}>Explore Education</button>
                        </Link>
                    </div>
                </div>
            </section>

            <section style={styles.section}>
                <h2 style={styles.title}>Recent Activity</h2>
                <div style={{ backgroundColor: '#fff', borderRadius: '15px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    {loading ? <p>Loading activity logs...</p> : reports.length > 0 ? (
                        reports.map((report: any) => (
                            <div key={report.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #eee' }}>
                                <div>
                                    <span style={{ fontWeight: 'bold' }}>{report.title}</span>
                                    <p style={{ margin: '5px 0 0', fontSize: '0.9rem', color: '#7f8c8d' }}>ID: #{report.id} | {report.date}</p>
                                </div>
                                <span style={styles.statusBadge}>{report.status}</span>
                            </div>
                        ))
                    ) : <p>No records found.</p>}
                </div>
            </section>
        </div>
    );
}