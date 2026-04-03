"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost/eco-backend/admin/get_verified_complaints.php");
      const data = await res.json();
      if (Array.isArray(data)) setComplaints(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchComplaints(); }, []);

  const handleFinalAction = async (id: number, action: 'Approve' | 'Delete') => {
    if (!confirm(`Are you sure you want to ${action} this complaint?`)) return;

    try {
      const res = await fetch("http://localhost/eco-backend/admin/manage_complaints.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action })
      });
      const result = await res.json();
      if (result.success) {
        alert(`Complaint ${action}d successfully!`);
        fetchComplaints();
      }
    } catch (error) {
      alert("Error updating complaint.");
    }
  };

  return (
    <div style={styles.container}>
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>🌿 EcoSafe</h2>
        <nav style={styles.navStack}>
          <Link href="/admin/dashbord" style={styles.navLink}> Dashboard</Link>
          <Link href="/admin/complaints" style={styles.activeNavLink}> Complaints</Link>
          <Link href="/admin/events" style={styles.navLink}> Events</Link>
          <Link href="/admin/members" style={styles.navLink}> Members </Link>
          <Link href="/admin/reports" style={styles.navLink}> Reports</Link>
        </nav>
      </div>

      {/* MAIN */}
      <div style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.mainHeading}>Final Complaint Review</h1>
          <button onClick={fetchComplaints} style={styles.refreshBtn}>
            {loading ? "Loading..." : "🔄 Refresh List"}
          </button>
        </div>

        <div style={styles.infoBox}>
          ⭐ These incidents have been <strong>Verified as TRUE</strong> by Members. Admin final approval is required.
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead style={styles.tableHead}>
              <tr>
                <th style={styles.th}>Incident Type</th>
                <th style={styles.th}>Location</th>
                <th style={styles.th}>Description</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c: any) => (
                <tr key={c.id} style={styles.tableRow}>
                  <td style={styles.td}><strong>{c.type}</strong></td>
                  <td style={styles.td}>{c.location}</td>
                  <td style={{...styles.td, maxWidth: '300px'}}>{c.description}</td>
                  <td style={styles.td}>
                    <button onClick={() => handleFinalAction(c.id, 'Approve')} style={styles.approveBtn}>Approve</button>
                    <button onClick={() => handleFinalAction(c.id, 'Delete')} style={styles.deleteBtn}>Delete</button>
                  </td>
                </tr>
              ))}
              {complaints.length === 0 && !loading && (
                <tr><td colSpan={4} style={{padding: '40px', textAlign: 'center', color: '#888'}}>No verified complaints awaiting review.</td></tr>
              )}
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
  logo: { fontSize: '24px', fontWeight: 'bold', marginBottom: '40px' },
  navStack: { display: 'flex', flexDirection: 'column', gap: '10px' },
  navLink: { color: 'rgba(255,255,255,0.7)', textDecoration: 'none', padding: '12px 15px', borderRadius: '8px' },
  activeNavLink: { background: 'rgba(163, 177, 138, 0.2)', color: '#A3B18A', fontWeight: 'bold', padding: '12px 15px', borderRadius: '8px' },
  main: { flex: 1, padding: '40px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  mainHeading: { color: '#1b2e24', margin: 0, fontSize: '26px', fontWeight: '800' },
  infoBox: { background: '#e8f5e9', color: '#2d6a4f', padding: '15px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px', border: '1px solid #c8e6c9' },
  refreshBtn: { background: '#1b2e24', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' },
  tableWrapper: { background: 'white', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHead: { background: '#f1f3f5', textAlign: 'left' },
  th: { padding: '15px 20px', color: '#444', fontSize: '12px', textTransform: 'uppercase' },
  td: { padding: '18px 20px', borderBottom: '1px solid #eee' },
  approveBtn: { background: '#2d6a4f', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer', marginRight: '5px', fontWeight: 'bold' },
  deleteBtn: { background: '#ffebee', color: '#c62828', border: 'none', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }
};