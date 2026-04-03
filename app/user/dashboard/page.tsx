"use client";


import Link from 'next/link';
import React, { useState, useEffect } from 'react';

// --- STYLES (Pure CSS-in-JS to avoid external CSS files/libraries) ---
const styles = {
    page: { fontFamily: "'Segoe UI', Roboto, sans-serif", backgroundColor: '#f4f7f6', color: '#2d3436', margin: 0 },
    nav: { display: 'flex', justifyContent: 'space-between', padding: '20px 5%', backgroundColor: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', position: 'sticky' as 'sticky', top: 0, zIndex: 1000 },
    hero: { 
        height: '80vh', 
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2000")', 
        backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', flexDirection: 'column' as 'column', 
        justifyContent: 'center', alignItems: 'center', color: '#fff', textAlign: 'center' as 'center', padding: '0 20px' 
    },
    section: { padding: '80px 10%' },
    title: { fontSize: '2.5rem', color: '#1b4332', marginBottom: '20px' },
    cardGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', marginTop: '40px' },
    card: { backgroundColor: '#fff', padding: '30px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', textAlign: 'center' as 'center' },
    btn: { padding: '12px 30px', backgroundColor: '#2d6a4f', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' as 'bold', transition: '0.3s' },
    infoBlock: { display: 'flex', flexWrap: 'wrap' as 'wrap', gap: '50px', alignItems: 'center', margin: '50px 0' },
    sideImg: { width: '100%', maxWidth: '550px', borderRadius: '20px', boxShadow: '0 15px 30px rgba(0,0,0,0.2)' },
    statusBadge: { padding: '5px 12px', borderRadius: '20px', fontSize: '0.8rem', backgroundColor: '#e1eedd', color: '#1b4332', fontWeight: 'bold' as 'bold' }
};

export default function UserDashboard() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    // FETCH DATA FROM PHP BACKEND
    useEffect(() => {
        // Change this URL to your actual PHP path (e.g., http://localhost/project/api/get_user_info.php)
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
        
    
            {/* Hero Section */}
            <header style={styles.hero}>
                <h1 style={{ fontSize: '4rem', marginBottom: '10px' }}>Welcome, Protector</h1>
                <p style={{ fontSize: '1.3rem', maxWidth: '800px' }}>
                    You are now part of a community dedicated to preserving nature and protecting the voiceless. 
                    Explore resources, report incidents, and stay updated.
                </p>
                <div style={{ marginTop: '30px' }}>
                    <button style={styles.btn} onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}>View Dashboard</button>
                </div>
            </header>

            {/* Quick Actions Section */}
            <section style={styles.section}>
                <h2 style={{ ...styles.title, textAlign: 'center' }}>Take Action Today</h2>
                <div style={styles.cardGrid}>
                    <Link href="/user/report">
                        <div style={styles.card}>   
                            <div style={{ fontSize: '3rem' }}></div>
                            <h3>Report Cruelty</h3>
                            <p>Submit evidence of animal harm or tree cutting.</p>
                            <button style={styles.btn}>New Report</button>
                        </div>
                    </Link>
                    <Link href="/user/eventorg">
                        <div style={styles.card}>
                            <div style={{ fontSize: '3rem' }}>                          </div>
                            <h3>Plantation Event</h3>
                            <p>Host or join a tree-planting drive in your area.</p>
                            <button style={styles.btn}>Organize</button>
                        </div>
                    </Link>
                    <Link href="/user/knowlwdge">
                        <div style={styles.card}>
                            <div style={{ fontSize: '3rem' }}></div>
                            <h3>Knowledge Hub</h3>
                            <p>Read the latest articles on Cow Protection.</p>
                            <button style={styles.btn}>Read Now</button>
                        </div>
                    </Link>
                </div>
            </section>

            {/* Detailed Content Section 1: Education */}
            <section style={{ ...styles.section, backgroundColor: '#fff' }}>
                <div style={styles.infoBlock}>
                    <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800" style={styles.sideImg} alt="Nature" />
                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <h2 style={styles.title}>Learn & Protect</h2>
                        <p style={{ fontSize: '1.1rem', color: '#636e72' }}>
                            Our **Education Module** provides deep insights into Waste Management and Animal First Aid. 
                            Understanding the signs of animal distress is the first step toward saving a life.
                        </p>
                        <ul style={{ paddingLeft: '20px', color: '#2d6a4f', fontWeight: '500' }}>
                            <li>Proper cow welfare guidelines</li>
                            <li>How to handle stray animal emergencies</li>
                            <li>Effective waste segregation techniques</li>
                        </ul>
                        <button style={{ ...styles.btn, backgroundColor: '#1b4332', marginTop: '20px' }}>Explore Education</button>
                    </div>
                </div>
            </section>

            {/* Recent Reports / Dynamic Data Section */}
            <section style={styles.section}>
                <h2 style={styles.title}>Your Recent Activity</h2>
                <div style={{ backgroundColor: '#fff', borderRadius: '15px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    {loading ? (
                        <p>Fetching your data from the system...</p>
                    ) : reports.length > 0 ? (
                        reports.map((report: any) => (
                            <div key={report.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #eee' }}>
                                <div>
                                    <span style={{ fontWeight: 'bold' }}>{report.title}</span>
                                    <p style={{ margin: '5px 0 0', fontSize: '0.9rem', color: '#7f8c8d' }}>Filed on: {report.date}</p>
                                </div>
                                <span style={styles.statusBadge}>{report.status}</span>
                            </div>
                        ))
                    ) : (
                        <p>No reports found. Start by making your first report!</p>
                    )}
                </div>
            </section>

        
        </div>
    );
}