"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminReports() {
  const [reports, setReports] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost/eco-backend/admin/getReports.php");
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      if (Array.isArray(data)) setReports(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const filtered = reports.filter((r: any) => 
    r.report_text.toLowerCase().includes(search.toLowerCase()) || 
    r.report_type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>🌿 EcoSafe</h2>
        <nav style={styles.navStack}>
          <Link href="/admin/dashbord" style={styles.navLink}> Dashboard</Link>
          <Link href="/admin/complaints" style={styles.navLink}> Complaints</Link>
          <Link href="/admin/events" style={styles.navLink}> Events</Link>
          <Link href="/admin/requests" style={styles.navLink}>Request </Link>
          <Link href="/admin/members" style={styles.navLink}> Members </Link>
          <Link href="/admin/reports" style={styles.activeNavLink}> Reports</Link>
        </nav>
      </div>

      <div style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.mainHeading}>Incoming Reports Log</h1>
          <button onClick={fetchData} style={styles.refreshBtn}>
            {loading ? "Loading..." : "🔄 Refresh Feed"}
          </button>
        </div>

        <div style={styles.infoBox}>
          ℹ️ This section is <strong>Read-Only</strong>. You can view all evidence and documents submitted by members.
        </div>

        <input 
            placeholder=" Filter by keyword or request type..." 
            style={styles.searchInput} 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
        />

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead style={styles.tableHead}>
              <tr>
                <th style={styles.th}>Date & Time</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Report Details & Evidence</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r: any) => (
                <tr key={r.id} style={styles.tableRow}>
                  <td style={styles.td}>
                    <span style={styles.dateText}>{new Date(r.created_at).toLocaleString()}</span>
                  </td>
                  <td style={styles.td}>
                    <span style={styles.typeTag}>{r.report_type}</span>
                  </td>
                  <td style={styles.td}>
                    <p style={styles.messageText}>{r.report_text}</p>
                    
                    {/* FILE LINK LOGIC START */}
                    {r.file_path && (
                      <div style={{ marginTop: '10px' }}>
                        <a 
                          href={`http://localhost/eco-backend/uploads/${r.file_path}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          style={styles.fileLink}
                        >
                          📄 View Attached Document / Proof
                        </a>
                      </div>
                    )}
                    {/* FILE LINK LOGIC END */}
                    
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles: any = {
  container: { display: 'flex', minHeight: '100vh', background: '#f8f9fa', fontFamily: "'Inter', sans-serif" },
  sidebar: { width: '260px', background: '#1b2e24', color: 'white', padding: '30px' },
  logo: { fontSize: '24px', marginBottom: '40px', fontWeight: 'bold' },
  navStack: { display: 'flex', flexDirection: 'column', gap: '10px' },
  navLink: { color: 'rgba(255,255,255,0.7)', textDecoration: 'none', padding: '12px 15px', borderRadius: '8px' },
  activeNavLink: { background: 'rgba(163, 177, 138, 0.2)', color: '#A3B18A', fontWeight: 'bold', padding: '12px 15px', borderRadius: '8px' },
  main: { flex: 1, padding: '40px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  mainHeading: { color: '#1b2e24', margin: 0, fontSize: '26px', fontWeight: '800' },
  infoBox: { background: '#e3f2fd', color: '#0d47a1', padding: '15px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px' },
  refreshBtn: { background: '#2d6a4f', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '8px', cursor: 'pointer' },
  searchInput: { width: '100%', padding: '14px', borderRadius: '10px', border: '1px solid #ddd', marginBottom: '20px', outline: 'none' },
  tableWrapper: { background: 'white', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHead: { background: '#f1f3f5', textAlign: 'left' },
  th: { padding: '15px 20px', color: '#444', fontSize: '12px', textTransform: 'uppercase' },
  td: { padding: '18px 20px', borderBottom: '1px solid #eee', verticalAlign: 'top' },
  dateText: { color: '#888', fontSize: '13px' },
  typeTag: { background: '#f0f4f1', color: '#2d6a4f', padding: '4px 10px', borderRadius: '5px', fontSize: '11px', fontWeight: 'bold' },
  messageText: { margin: 0, color: '#333', fontSize: '15px', lineHeight: '1.5' },
  fileLink: { 
    display: 'inline-block',
    color: '#2d6a4f', 
    fontSize: '12px', 
    fontWeight: 'bold', 
    textDecoration: 'none', 
    background: '#f1f8f5', 
    padding: '5px 10px', 
    borderRadius: '5px',
    border: '1px solid #A3B18A'
  }
};