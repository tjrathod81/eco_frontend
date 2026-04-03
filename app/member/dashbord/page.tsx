"use client";

import Link from 'next/link';
import React, { useState, useEffect } from 'react';

const MemberDashboard: React.FC = () => {
  const [stats, setStats] = useState({ pending: 0, verified: 0, events: 0 });
  const [loading, setLoading] = useState(true);

  // FETCH REAL DATA FROM DB
  const fetchStats = async () => {
    try {
      const res = await fetch("http://localhost/eco-backend/member/get_member_stats.php");
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error("Failed to fetch real stats:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div style={styles.container}>
      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <div style={styles.logoSection}>
          <span style={{fontSize: '32px'}}>🌿</span>
          <h2 style={styles.logoText}>EcoSafe <br/><span style={styles.logoSubtext}>Member Portal</span></h2>
        </div>

        <nav style={styles.menu}>
          <Link href="/member/dashboard" style={{ textDecoration: 'none' }}>
            <div style={{...styles.menuItem, ...styles.activeMenu}}>🏠 Dashboard</div>
          </Link>
          <Link href="/member/complaints" style={{ textDecoration: 'none' }}>
            <div style={styles.menuItem}>🔍 Verify Incidents</div>
          </Link>
          <Link href="/member/eventlist" style={{ textDecoration: 'none' }}>
            <div style={styles.menuItem}>📅 Events List</div>
          </Link>
          <Link href="/member/reports" style={{ textDecoration: 'none' }}>
            <div style={styles.menuItem}>📊 Send Report</div>
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main style={styles.main}>
        
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>Hello, Champion! 👋</h1>
            <p style={styles.quoteText}>
              "You are the **gem** of our mission. Your verification protects our ecosystem."
            </p>
          </div>
          <div style={styles.profileBadge}>
            <div style={styles.avatar}>M</div>
            <span>Field Member</span>
          </div>
        </header>

        {/* REAL STATS CARDS FROM DB */}
        <div style={styles.cards}>
          <Card title="To Verify" value={stats.pending} icon="⏳" color="#92400e" bg="#fef3c7" />
          <Card title="Verified" value={stats.verified} icon="✅" color="#166534" bg="#dcfce7" />
          <Card title="Open Events" value={stats.events} icon="🌳" color="#1e40af" bg="#dbeafe" />
        </div>

        {/* MOTIVATIONAL BANNER */}
        <div style={styles.banner}>
          <div style={styles.bannerContent}>
            <h3>{stats.pending > 0 ? `You have ${stats.pending} tasks pending!` : "All caught up!"}</h3>
            <p>Your dedication to cow protection and environmental safety is vital. Review incidents and help our Admin take informed actions.</p>
            <Link href="/member/complaints">
              <button style={styles.bannerBtn}>Go to Verifications</button>
            </Link>
          </div>
          <div style={styles.bannerEmoji}>🌍</div>
        </div>

        <div style={styles.infoSection}>
            <h3 style={{color: '#1B2E24', marginBottom: '15px'}}>Member Guidelines</h3>
            <ul style={{color: '#555', lineHeight: '1.8', fontSize: '14px'}}>
                <li>Check <strong>GPS coordinates</strong> for every incident location.</li>
                <li>Verify <strong>Evidence paths</strong> (photos/videos) before marking as True.</li>
                <li>Fake reports should be <strong>deleted</strong> immediately to save Admin time.</li>
            </ul>
        </div>
      </main>
    </div>
  );
};

/* Mini Component for Cards */
function Card({ title, value, icon, color, bg }: any) {
  return (
    <div style={styles.card}>
      <div style={{...styles.iconBox, backgroundColor: bg, color: color}}>{icon}</div>
      <div>
        <p style={styles.cardTitle}>{title}</p>
        <h2 style={styles.cardValue}>{value}</h2>
      </div>
    </div>
  );
}

const styles: any = {
  container: { display: "flex", minHeight: "100vh", background: "#f0f2f0", backgroundImage: "radial-gradient(at 0% 0%, #E3EED4 0, transparent 50%)", fontFamily: "'Inter', sans-serif" },
  sidebar: { width: "280px", background: "#1B2E24", color: "white", padding: "40px 25px", display: "flex", flexDirection: "column" },
  logoSection: { display: "flex", alignItems: "center", gap: "15px", marginBottom: "50px" },
  logoText: { fontSize: "20px", lineHeight: "1.2", margin: 0 },
  logoSubtext: { fontSize: "12px", opacity: 0.6, textTransform: "uppercase" },
  menu: { display: "flex", flexDirection: "column", gap: "8px", flex: 1 },
  menuItem: { padding: "14px 18px", borderRadius: "12px", cursor: "pointer", fontSize: "15px", color: "rgba(255,255,255,0.7)" },
  activeMenu: { background: "rgba(163, 177, 138, 0.2)", color: "#A3B18A", fontWeight: "600", borderLeft: "4px solid #A3B18A" },
  main: { flex: 1, padding: "40px", overflowY: "auto" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "40px" },
  heading: { margin: 0, color: "#1B2E24", fontSize: "32px", fontWeight: "800" },
  quoteText: { color: "#555", fontSize: "16px", marginTop: "10px", fontStyle: "italic" },
  profileBadge: { display: "flex", alignItems: "center", gap: "12px", background: "white", padding: "8px 16px", borderRadius: "50px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" },
  avatar: { width: "32px", height: "32px", background: "#A3B18A", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" },
  cards: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "25px", marginBottom: "40px" },
  card: { background: "white", padding: "25px", borderRadius: "24px", display: "flex", alignItems: "center", gap: "20px" },
  iconBox: { width: "50px", height: "50px", borderRadius: "15px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" },
  cardTitle: { margin: 0, fontSize: "13px", color: "#888", fontWeight: "bold" },
  cardValue: { margin: "5px 0 0 0", fontSize: "28px", color: "#1B2E24" },
  banner: { background: "#1B2E24", color: "white", padding: "40px", borderRadius: "30px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px", position: "relative" },
  bannerContent: { zIndex: 2 },
  bannerBtn: { marginTop: "20px", padding: "12px 25px", background: "#A3B18A", border: "none", borderRadius: "10px", fontWeight: "bold", cursor: "pointer" },
  bannerEmoji: { fontSize: "100px", opacity: 0.2, position: "absolute", right: "20px" },
  infoSection: { background: "rgba(255,255,255,0.6)", padding: "30px", borderRadius: "24px", border: "1px solid white" }
};

export default MemberDashboard;