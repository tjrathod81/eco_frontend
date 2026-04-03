"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Status Badge for Requests
const RequestStatusBadge = ({ status }: { status: string }) => {
  const badgeStyles: any = {
    Approved: { bg: '#dcfce7', text: '#166534' },
    Verified: { bg: '#dbeafe', text: '#1e40af' },
    Rejected: { bg: '#fee2e2', text: '#991b1b' },
    Pending: { bg: '#fef3c7', text: '#92400e' },
  };
  const current = badgeStyles[status] || badgeStyles.Pending;
  return (
    <span style={{ 
        background: current.bg, 
        color: current.text, 
        padding: '5px 12px', 
        borderRadius: '20px', 
        fontSize: '11px', 
        fontWeight: 'bold' 
    }}>
      {status}
    </span>
  );
};

export default function AdminRequests() {
  const [requests, setRequests] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const fetchRequests = async () => {
    const res = await fetch("http://localhost/eco-backend/admin/getRequests.php");
    const data = await res.json();
    if (Array.isArray(data)) setRequests(data);
  };

  useEffect(() => { fetchRequests(); }, []);

  const handleAction = async (id: number, status: string) => {
  try {
    const res = await fetch("http://localhost/eco-backend/admin/approve_request.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status })
    });

    if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
    }

    const result = await res.json();
    if (result.success) {
      alert(`Request ${status} successfully!`);
      fetchRequests(); 
    }
  } catch (error) {
    console.error("Action failed:", error);
    alert("Could not connect to the server. Check if XAMPP is running and CORS is enabled.");
  }
};

  const filtered = requests.filter((r: any) => 
    r.type.toLowerCase().includes(search.toLowerCase()) || 
    (r.status && r.status.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={styles.container}>
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>🌿 EcoSafe</h2>
        <nav style={styles.navStack}>
          <Link href="/admin/dashbord" style={styles.navLink}> Dashboard</Link>
          <Link href="/admin/complaints" style={styles.navLink}> Complaints</Link>
          <Link href="/admin/events" style={styles.navLink}> Events</Link>
          <Link href="/admin/requests" style={styles.activeNavLink}> Requests</Link>
          <Link href="/admin/members" style={styles.navLink}> Members </Link>
          <Link href="/admin/reports" style={styles.navLink}> Reports</Link>
        </nav>
      </div>

      {/* MAIN */}
      <div style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.mainHeading}>User Requests</h1>
          <p style={{color: '#666', margin: 0}}>Verify event proposals and volunteer registrations.</p>
        </div>

        <input 
            placeholder=" Search by type or status..." 
            style={styles.searchInput} 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
        />

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead style={styles.tableHead}>
              <tr>
                <th style={styles.th}>Request ID</th>
                <th style={styles.th}>Type / Proposal</th>
                <th style={styles.th}>Reference ID</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Manage</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r: any) => (
                <tr key={r.id} style={styles.tableRow}>
                  <td style={styles.td}>#{r.id}</td>
                  <td style={styles.td}>
                    <strong style={styles.eventTitle}>{r.type}</strong>
                  </td>
                  <td style={styles.td}>{r.reference_id || '—'}</td>
                  <td style={styles.td}><RequestStatusBadge status={r.status} /></td>
                  <td style={styles.td}>
                    {r.status === 'Pending' ? (
                      <>
                        <button onClick={() => handleAction(r.id, 'Approved')} style={styles.editBtn}>Approve</button>
                        <button onClick={() => handleAction(r.id, 'Rejected')} style={styles.delBtn}>Reject</button>
                      </>
                    ) : (
                      <span style={{color: '#bbb', fontSize: '12px'}}>No actions</span>
                    )}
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

// Reuse your exact styles for consistency
const styles: any = {
  container: { display: 'flex', minHeight: '100vh', background: '#f8f9fa', fontFamily: "'Inter', sans-serif" },
  sidebar: { width: '260px', background: '#1b2e24', color: 'white', padding: '30px', boxShadow: '2px 0 10px rgba(0,0,0,0.1)' },
  logo: { fontSize: '24px', marginBottom: '40px', fontWeight: 'bold' },
  navStack: { display: 'flex', flexDirection: 'column', gap: '10px' },
  navLink: { color: 'rgba(255,255,255,0.7)', textDecoration: 'none', padding: '12px 15px', borderRadius: '8px', transition: '0.3s' },
  activeNavLink: { background: 'rgba(163, 177, 138, 0.2)', color: '#A3B18A', textDecoration: 'none', fontWeight: 'bold', padding: '12px 15px', borderRadius: '8px' },
  main: { flex: 1, padding: '40px' },
  header: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: '30px', gap: '5px' },
  mainHeading: { color: '#1b2e24', margin: 0, fontSize: '28px', fontWeight: '800' },
  searchInput: { width: '100%', padding: '14px 20px', borderRadius: '12px', border: '1px solid #ddd', marginBottom: '25px', fontSize: '15px', outline: 'none', background: 'white' },
  tableWrapper: { background: 'white', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  tableHead: { background: '#f8fdfa' },
  th: { padding: '18px 20px', color: '#666', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px' },
  td: { padding: '18px 20px', borderBottom: '1px solid #f1f1f1' },
  tableRow: { transition: '0.2s' },
  eventTitle: { color: '#1b2e24', fontSize: '15px' },
  editBtn: { background: '#e3f2fd', color: '#1565c0', border: 'none', padding: '8px 15px', borderRadius: '8px', cursor: 'pointer', marginRight: '8px', fontWeight: '600' },
  delBtn: { background: '#ffebee', color: '#c62828', border: 'none', padding: '8px 15px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
};