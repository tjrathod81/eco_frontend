"use client";
import Link from 'next/link';
import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>({});
  const [requests, setRequests] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost/eco-backend/admin/getDashboardStats.php")
      .then(res => res.json())
      .then(setStats);

    fetch("http://localhost/eco-backend/admin/getRequests.php")
      .then(res => res.json())
      .then(setRequests);

    fetch("http://localhost/eco-backend/admin/getEvents.php")
      .then(res => res.json())
      .then(setEvents);
  }, []);

  return (
    <div style={styles.container}>

      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <div style={styles.logoSection}>
          <span style={{fontSize: '32px'}}>🌿</span>
          <h2 style={styles.logoText}>EcoSafe <br/><span style={styles.logoSubtext}>Admin Panel</span></h2>
        </div>

        <div style={styles.menu}>
          <Link href="/admin/dashboard" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Dashboard" active />
          </Link>
          
          <Link href="/admin/complaints" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Complaints" />
          </Link>
          
          <Link href="/admin/events" style={{ textDecoration: 'none' }}>
            <MenuItem text="Events" />
          </Link>
          
          <Link href="/admin/requests" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Requests" />
          </Link>
          
          {/* This links to the CRUD page we just built */}
          <Link href="/admin/members" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Members" />
          </Link>
          
          <Link href="/admin/reports" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Reports" />
          </Link>
        </div>
        
        <div style={styles.sidebarFooter}>
          <p style={{fontSize: '12px', opacity: 0.6}}>v2.0 SSIP Edition</p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.main}>
        
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>Overview</h1>
            <p style={{color: '#666', marginTop: '-15px'}}>Welcome back, Admin. Here is what's happening today.</p>
          </div>
          <div style={styles.adminProfile}>
            <div style={styles.avatar}>A</div>
            <span>System Administrator</span>
          </div>
        </header>

        {/* STATS CARDS */}
        <div style={styles.cards}>
          <Card title="Total Complaints" value={stats.total_complaints} icon="📝" color="#344E41" />
          <Card title="Pending Review" value={stats.pending} icon="⏳" color="#f59e0b" />
          <Card title="Previous Events" value={stats.done_events} icon="✅" color="#2e7d32" />
          <Card title="Active Events" value={stats.events} icon="🌟" color="#1565c0" />
          <Card title="Total Members" value={stats.members} icon="🤝" color="#6d4c41" />
        </div>

        <div style={styles.bottomGrid}>
          {/* REQUESTS TABLE */}
          <div style={styles.box}>
            <div style={styles.boxHeader}>
              <h2 style={styles.subHeading}>Recent Requests</h2>
              <button style={styles.viewAllBtn}>View All</button>
            </div>
            <div style={styles.tableHeader}>
              <span>Type</span>
              <span>Status</span>
            </div>
            {requests.map((r, i) => (
              <div key={i} style={styles.row}>
                <span style={{fontWeight: 500}}>{r.type}</span>
                <Status status={r.status} />
              </div>
            ))}
          </div>

          {/* EVENTS GRID */}
          <div style={styles.box}>
            <div style={styles.boxHeader}>
              <h2 style={styles.subHeading}>Latest Events</h2>
              <button style={styles.viewAllBtn}>Schedule</button>
            </div>
            <div style={styles.eventsGrid}>
              {events.map((e, i) => (
                <div key={i} style={styles.eventCard}>
                  <div style={styles.eventIcon}>📍</div>
                  <h3 style={styles.eventTitle}>{e.title}</h3>
                  <p style={styles.eventDetail}>{e.location}</p>
                  <p style={styles.eventDate}>{e.date}</p>
                  <div style={{marginTop: '10px'}}>
                    <Status status={e.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* COMPONENTS */

function MenuItem({ text, active = false }: any) {
  return (
    <div style={{
      ...styles.menuItem,
      ...(active ? styles.activeMenu : {})
    }}>
      {text}
    </div>
  );
}

function Card({ title, value, icon, color }: any) {
  return (
    <div style={styles.card}>
      <div style={{...styles.cardIconBox, backgroundColor: color + '20', color: color}}>
        {icon}
      </div>
      <div>
        <p style={styles.cardTitle}>{title}</p>
        <h2 style={styles.cardValue}>{value || 0}</h2>
      </div>
    </div>
  );
}

function Status({ status }: any) {
  let bg = "#f59e0b";
  let color = "#fff";
  if (status === "Approved") bg = "#dcfce7", color = "#166534";
  if (status === "Rejected") bg = "#fee2e2", color = "#991b1b";
  if (status === "Verified") bg = "#dbeafe", color = "#1e40af";
  if (status === "Pending") bg = "#fef3c7", color = "#92400e";

  return (
    <span style={{ ...styles.status, background: bg, color: color }}>
      {status}
    </span>
  );
}

/* STYLES */

const styles: any = {
  container: {
    display: "flex",
    minHeight: "100vh",
    background: "#f0f2f0", // Clean subtle grey-green
    backgroundImage: "radial-gradient(at 0% 0%, #E3EED4 0, transparent 50%), radial-gradient(at 50% 0%, #DDE5D7 0, transparent 50%)",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },

  /* SIDEBAR */
  sidebar: {
    width: "280px",
    background: "#1B2E24", // Deep forest green
    color: "white",
    padding: "40px 25px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "4px 0 20px rgba(0,0,0,0.1)",
  },

  logoSection: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "50px",
  },

  logoText: {
    fontSize: "20px",
    lineHeight: "1.2",
    margin: 0,
  },

  logoSubtext: {
    fontSize: "12px",
    fontWeight: "normal",
    opacity: 0.6,
    textTransform: "uppercase",
    letterSpacing: "1px",
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    flex: 1,
  },

  menuItem: {
    padding: "14px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    fontSize: "15px",
    color: "rgba(255,255,255,0.7)",
  },

  activeMenu: {
    background: "rgba(163, 177, 138, 0.2)",
    color: "#A3B18A",
    fontWeight: "600",
    borderLeft: "4px solid #A3B18A",
    borderRadius: "4px 12px 12px 4px",
  },

  sidebarFooter: {
    paddingTop: "20px",
    borderTop: "1px solid rgba(255,255,255,0.1)",
  },

  /* MAIN */
  main: {
    flex: 1,
    padding: "40px",
    overflowY: "auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "40px",
  },

  heading: {
    margin: 0,
    color: "#1B2E24",
    fontSize: "32px",
    fontWeight: "800",
  },

  adminProfile: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "white",
    padding: "8px 16px",
    borderRadius: "50px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    fontSize: "14px",
    fontWeight: "600",
  },

  avatar: {
    width: "32px",
    height: "32px",
    background: "#A3B18A",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#1B2E24",
  },

  /* CARDS */
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "35px",
  },

  card: {
    background: "white",
    padding: "24px",
    borderRadius: "24px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
    border: "1px solid rgba(255,255,255,0.8)",
  },

  cardIconBox: {
    width: "50px",
    height: "50px",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
  },

  cardTitle: {
    margin: 0,
    fontSize: "13px",
    color: "#666",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },

  cardValue: {
    margin: "4px 0 0 0",
    fontSize: "28px",
    color: "#1B2E24",
  },

  /* BOTTOM GRID */
  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1.5fr",
    gap: "25px",
  },

  box: {
    background: "white",
    padding: "30px",
    borderRadius: "28px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
  },

  boxHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },

  subHeading: {
    margin: 0,
    fontSize: "20px",
    color: "#1B2E24",
  },

  viewAllBtn: {
    background: "none",
    border: "1px solid #ddd",
    padding: "6px 14px",
    borderRadius: "8px",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: "600",
    color: "#666",
  },

  tableHeader: {
    display: "flex",
    justifyContent: "space-between",
    paddingBottom: "10px",
    borderBottom: "2px solid #f0f0f0",
    fontSize: "12px",
    fontWeight: "bold",
    color: "#aaa",
    textTransform: "uppercase",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 0",
    borderBottom: "1px solid #f8f8f8",
  },

  /* EVENTS */
  eventsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
  },

  eventCard: {
    background: "#f9fbf9",
    padding: "20px",
    borderRadius: "20px",
    border: "1px solid #edf2ef",
    transition: "transform 0.2s ease",
  },

  eventIcon: {
    fontSize: "20px",
    marginBottom: "10px",
  },

  eventTitle: {
    margin: "0 0 8px 0",
    fontSize: "16px",
    color: "#1B2E24",
  },

  eventDetail: {
    margin: "0",
    fontSize: "13px",
    color: "#666",
  },

  eventDate: {
    margin: "4px 0",
    fontSize: "12px",
    color: "#A3B18A",
    fontWeight: "bold",
  },

  /* STATUS */
  status: {
    padding: "6px 14px",
    borderRadius: "10px",
    fontSize: "11px",
    fontWeight: "bold",
    textTransform: "uppercase",
    display: "inline-block",
  },
};