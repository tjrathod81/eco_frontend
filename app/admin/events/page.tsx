"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Updated Status Badge Component
const StatusBadge = ({ status }: { status: string }) => {
  const badgeStyles: any = {
    Done: { bg: '#dcfce7', text: '#166534' },
    "Coming soon": { bg: '#dbeafe', text: '#1e40af' },
    Pending: { bg: '#fef3c7', text: '#92400e' },
  };
  const current = badgeStyles[status] || badgeStyles.Pending;
  return (
    <span style={{ background: current.bg, color: current.text, padding: '5px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' }}>
      {status}
    </span>
  );
};

export default function AdminEvents() {
  const [events, setEvents] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: null, title: '', description: '', location: '', date: '', status: 'Pending' });

  // Get today's date in YYYY-MM-DD format for the 'min' attribute
  const today = new Date().toISOString().split('T')[0];

  const fetchData = async () => {
    const res = await fetch("http://localhost/eco-backend/admin/getEvents.php");
    const data = await res.json();
    if (Array.isArray(data)) setEvents(data);
  };

  useEffect(() => { fetchData(); }, []);

  const filtered = events.filter((e: any) => e.title.toLowerCase().includes(search.toLowerCase()));

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    
    // Safety check: Don't allow submission of past dates
    if(formData.date < today) {
        alert("You cannot create or move an event to a past date.");
        return;
    }

    const res = await fetch("http://localhost/eco-backend/admin/manageEvents.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    if ((await res.json()).success) {
      setIsModalOpen(false);
      fetchData();
    }
  };

  const deleteItem = async (id: number) => {
    if (confirm("Delete event?")) {
      await fetch(`http://localhost/eco-backend/admin/deleteEvent.php?id=${id}`);
      fetchData();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>🌿 EcoSafe</h2>
        <nav style={styles.navStack}>
          <Link href="/admin/dashbord" style={styles.navLink}> Dashboard</Link>
          <Link href="/admin/complaints" style={styles.navLink}> Complaints</Link>
          <Link href="/admin/events" style={styles.activeNavLink}> Events</Link>
          <Link href="/admin/requests" style={styles.navLink}>Request </Link>
          <Link href="/admin/members" style={styles.navLink}> Members </Link>
          <Link href="/admin/reports" style={styles.navLink}> Reports</Link>
        </nav>
      </div>

      <div style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.mainHeading}>Event Management</h1>
          <button 
            onClick={() => { setFormData({id:null, title:'', description:'', location:'', date: today, status:'Pending'}); setIsModalOpen(true); }} 
            style={styles.addBtn}
          >
            + Create Event
          </button>
        </div>

        <input placeholder="Search events..." style={styles.searchInput} value={search} onChange={e => setSearch(e.target.value)} />

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead style={styles.tableHead}>
              <tr>
                <th style={styles.th}>Event</th>
                <th style={styles.th}>Location</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e: any) => (
                <tr key={e.id} style={styles.tableRow}>
                  <td style={styles.td}>
                    <strong style={styles.eventTitle}>{e.title}</strong><br/>
                    <small style={styles.eventDesc}>{e.description}</small>
                  </td>
                  <td style={styles.td}>{e.location}</td>
                  <td style={styles.td}>{e.date}</td>
                  <td style={styles.td}><StatusBadge status={e.status} /></td>
                  <td style={styles.td}>
                    {/* RULE: If status is 'Done', disable or hide the Edit button */}
                    {e.status !== "Done" ? (
                        <button onClick={() => { setFormData(e); setIsModalOpen(true); }} style={styles.editBtn}>Edit</button>
                    ) : (
                        <span style={{fontSize: '12px', color: '#999', marginRight: '8px'}}>Completed</span>
                    )}
                    <button onClick={() => deleteItem(e.id)} style={styles.delBtn}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div style={styles.overlay}>
          <form style={styles.modal} onSubmit={handleSubmit}>
            <h2 style={styles.modalHeading}>{formData.id ? "Edit Event" : "New Event"}</h2>
            <input placeholder="Title" value={formData.title} style={styles.input} onChange={v => setFormData({...formData, title: v.target.value})} required />
            <textarea placeholder="Description" value={formData.description} style={{...styles.input, height: '80px'}} onChange={v => setFormData({...formData, description: v.target.value})} />
            <input placeholder="Location" value={formData.location} style={styles.input} onChange={v => setFormData({...formData, location: v.target.value})} required />
            
            {/* DATE PICKER WITH PAST DATE BLOCKING */}
            <label style={{fontSize: '12px', color: '#666'}}>Event Date (Cannot be in the past)</label>
            <input 
                type="date" 
                min={today} 
                value={formData.date} 
                style={styles.input} 
                onChange={v => setFormData({...formData, date: v.target.value})} 
                required 
            />
            
            <select value={formData.status} style={styles.input} onChange={v => setFormData({...formData, status: v.target.value})}>
                <option value="Pending">Pending</option>
                <option value="Coming soon">Coming soon</option>
                <option value="Done">Done</option>
            </select>
            
            <div style={styles.modalActions}>
              <button type="submit" style={styles.saveBtn}>Save</button>
              <button type="button" onClick={() => setIsModalOpen(false)} style={styles.cancelBtn}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

// Styles remain the same as your previous version...
const styles: any = {
  container: { display: 'flex', minHeight: '100vh', background: '#f8f9fa', fontFamily: "'Inter', sans-serif" },
  sidebar: { width: '260px', background: '#1b2e24', color: 'white', padding: '30px', boxShadow: '2px 0 10px rgba(0,0,0,0.1)' },
  logo: { fontSize: '24px', marginBottom: '40px', fontWeight: 'bold' },
  navStack: { display: 'flex', flexDirection: 'column', gap: '10px' },
  navLink: { color: 'rgba(255,255,255,0.7)', textDecoration: 'none', padding: '12px 15px', borderRadius: '8px', transition: '0.3s' },
  activeNavLink: { background: 'rgba(163, 177, 138, 0.2)', color: '#A3B18A', textDecoration: 'none', fontWeight: 'bold', padding: '12px 15px', borderRadius: '8px' },
  main: { flex: 1, padding: '40px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  mainHeading: { color: '#1b2e24', margin: 0, fontSize: '28px', fontWeight: '800' },
  addBtn: { background: '#2d6a4f', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 10px rgba(45, 106, 79, 0.3)' },
  searchInput: { width: '100%', padding: '14px 20px', borderRadius: '12px', border: '1px solid #ddd', marginBottom: '25px', fontSize: '15px', outline: 'none', background: 'white' },
  tableWrapper: { background: 'white', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  tableHead: { background: '#f8fdfa' },
  th: { padding: '18px 20px', color: '#666', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px' },
  td: { padding: '18px 20px', borderBottom: '1px solid #f1f1f1' },
  tableRow: { transition: '0.2s' },
  eventTitle: { color: '#1b2e24', fontSize: '15px' },
  eventDesc: { color: '#888', fontSize: '12px' },
  editBtn: { background: '#e3f2fd', color: '#1565c0', border: 'none', padding: '8px 15px', borderRadius: '8px', cursor: 'pointer', marginRight: '8px', fontWeight: '600' },
  delBtn: { background: '#ffebee', color: '#c62828', border: 'none', padding: '8px 15px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modal: { background: 'white', padding: '35px', borderRadius: '24px', width: '420px', display: 'flex', flexDirection: 'column', gap: '18px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' },
  modalHeading: { margin: '0 0 5px 0', color: '#1b2e24', fontSize: '22px' },
  input: { padding: '12px 15px', borderRadius: '10px', border: '1px solid #ddd', fontSize: '14px', outline: 'none' },
  modalActions: { display: 'flex', gap: '12px', marginTop: '10px' },
  saveBtn: { flex: 1, background: '#2d6a4f', color: 'white', padding: '14px', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' },
  cancelBtn: { flex: 1, background: '#f5f5f5', color: '#666', padding: '14px', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }
};