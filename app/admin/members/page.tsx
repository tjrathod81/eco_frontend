"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// --- SUB-COMPONENT FOR SIDEBAR ---
function MenuItem({ text, active = false }: { text: string; active?: boolean }) {
  return (
    <div style={{
      ...styles.menuItem,
      ...(active ? styles.activeMenu : {}),
      cursor: 'pointer'
    }}>
      {text}
    </div>
  );
}

export default function AdminMemberControl() {
  type Member = { id: number; name: string; email: string; phone?: string; address?: string };

  const [members, setMembers] = useState<Member[]>([]);
  const [stats, setStats] = useState({ total_members: 0, profile_pending: 0 });
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // MATCHING YOUR TABLE: name, email, password
  const [formData, setFormData] = useState({ id: null as number | null, name: '', email: '', password: '' });

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost/eco-backend/admin/getMembers.php");
      const text = await res.text();
      
      try {
        const data = JSON.parse(text);
        if (Array.isArray(data)) {
          setMembers(data);
          const pending = data.filter((m: any) => !m.phone).length;
          setStats({ total_members: data.length, profile_pending: pending });
        }
      } catch (jsonErr) {
        console.error("PHP Error Response:", text);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost/eco-backend/admin/manageCredentials.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = await res.json();
      if (result.success) {
        alert("Saved successfully!");
        setIsModalOpen(false);
        setFormData({ id: null, name: '', email: '', password: '' });
        fetchData();
      } else {
        alert("Error: " + (result.error || "Check SQL"));
      }
    } catch (err) {
      alert("Check if XAMPP MySQL is started!");
    }
  };

  const deleteAccount = async (id: number) => {
    if (confirm("Permanently delete this member?")) {
      await fetch(`http://localhost/eco-backend/admin/deleteMember.php?id=${id}`);
      fetchData();
    }
  };

  return (
    <div style={styles.container}>
      
      {/* 1. SIDEBAR (YOUR EXACT UI) */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>🌿 EcoSafe Admin</h2>
        <div style={styles.menu}>
          <Link href="/admin/dashbord" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Dashboard" />
          </Link>
          
          <Link href="/admin/complaints" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Complaints" />
          </Link>
          
          <Link href="/admin/events" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Events" />
          </Link>
          
          <Link href="/admin/requests" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Requests" />
          </Link>
          
          <Link href="/admin/members" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Members" active />
          </Link>
          
          <Link href="/admin/reports" style={{ textDecoration: 'none' }}>
            <MenuItem text=" Reports" />
          </Link>
        </div>
      </div>

      {/* 2. MAIN CONTENT AREA */}
      <div style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={{margin: 0, color: '#1b2e24'}}>Member Credential Control</h1>
            <p style={{color: '#666'}}>Manage access for registered members.</p>
          </div>
          <button 
            onClick={() => { setFormData({id:null, name:'', email:'', password:''}); setIsModalOpen(true); }} 
            style={styles.addBtn}
          >
            + Create New Account
          </button>
        </div>

        <div style={styles.statsRow}>
          <div style={styles.statCard}><small>Total Members</small><h3>{stats.total_members}</h3></div>
          <div style={styles.statCard}><small>Pending Profiles</small><h3 style={{color: '#d35400'}}>{stats.profile_pending}</h3></div>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead style={{background: '#f1f3f1'}}>
              <tr>
                <th style={styles.th}>Email (Login)</th>
                <th style={styles.th}>Full Name</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id} style={styles.row}>
                  <td style={styles.td}><code style={styles.code}>{m.email}</code></td>
                  <td style={styles.td}><strong>{m.name}</strong></td>
                  <td style={styles.td}>
                    {m.phone ? <span style={{color: 'green'}}>✅ Complete</span> : <span style={{color: 'orange'}}>⏳ Pending</span>}
                  </td>
                  <td style={styles.td}>
                    <button 
                      onClick={() => { setFormData({id: m.id, name: m.name, email: m.email, password: ''}); setIsModalOpen(true); }} 
                      style={styles.editBtn}
                    >Edit</button>
                    <button onClick={() => deleteAccount(m.id)} style={styles.delBtn}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div style={styles.overlay}>
          <form style={styles.modal} onSubmit={handleSubmit}>
            <h2 style={{margin: '0 0 10px 0'}}>{formData.id ? "🔒 Update Access" : "🆕 New Account"}</h2>
            <label style={styles.label}>Full Name</label>
            <input style={styles.input} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            <label style={styles.label}>Email Address</label>
            <input style={styles.input} type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            <label style={styles.label}>{formData.id ? "Password (Leave blank to keep same)" : "Set Password"}</label>
            <input style={styles.input} type="password" onChange={e => setFormData({...formData, password: e.target.value})} required={!formData.id} />
            <div style={{display:'flex', gap: '10px', marginTop: '10px'}}>
              <button type="submit" style={styles.saveBtn}>Save</button>
              <button type="button" onClick={() => setIsModalOpen(false)} style={styles.cancelBtn}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

const styles: any = {
  container: { display: 'flex', minHeight: '100vh', background: '#f8f9fa', fontFamily: 'Arial, sans-serif' },
  sidebar: { width: '260px', background: '#1b2e24', color: 'white', padding: '40px 20px' },
  logo: { fontSize: '22px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', marginBottom: '30px' },
  menu: { display: 'flex', flexDirection: 'column', gap: '10px' },
  menuItem: { padding: '12px 15px', borderRadius: '8px', transition: '0.3s' },
  activeMenu: { background: '#A3B18A', color: '#1b2e24', fontWeight: 'bold' },
  main: { flex: 1, padding: '40px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  addBtn: { background: '#2d6a4f', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  statsRow: { display: 'flex', gap: '20px', marginBottom: '30px' },
  statCard: { background: 'white', padding: '20px', borderRadius: '15px', flex: 1, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' },
  tableWrapper: { background: 'white', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  th: { padding: '15px', borderBottom: '2px solid #eee' },
  td: { padding: '15px', borderBottom: '1px solid #eee' },
  code: { background: '#f1f1f1', padding: '3px 6px', borderRadius: '4px' },
  editBtn: { background: '#e3f2fd', color: '#1565c0', border: 'none', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', marginRight: '8px' },
  delBtn: { background: '#ffebee', color: '#c62828', border: 'none', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modal: { background: 'white', padding: '30px', borderRadius: '20px', width: '380px', display: 'flex', flexDirection: 'column', gap: '10px' },
  label: { fontSize: '13px', fontWeight: 'bold' },
  input: { padding: '10px', borderRadius: '8px', border: '1px solid #ddd' },
  saveBtn: { background: '#2d6a4f', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', flex: 1, cursor: 'pointer' },
  cancelBtn: { background: '#eee', border: 'none', padding: '12px', borderRadius: '8px', flex: 1, cursor: 'pointer' }
};