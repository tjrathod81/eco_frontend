"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function MemberVerifyPage() {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchIncidents = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost/eco-backend/member/get_pending_incidents.php');
      const data = await res.json();
      if (Array.isArray(data)) setIncidents(data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchIncidents(); }, []);

  const handleAction = async (id: number, decision: 'True' | 'Fake') => {
    const message = decision === 'True' 
      ? "Confirm this incident is REAL? It will be sent to Admin." 
      : "Confirm this incident is FAKE? It will be DELETED permanently.";
    
    if (!confirm(message)) return;

    try {
      const res = await fetch('http://localhost/eco-backend/member/verify_logic.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, decision })
      });
      const result = await res.json();
      if (result.success) {
        alert(decision === 'True' ? "Sent to Admin!" : "Incident deleted.");
        fetchIncidents();
      }
    } catch (err) {
      alert("Error processing verification.");
    }
  };

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>🌿 EcoSafe</h2>
        <nav style={styles.navStack}>
          <Link href="/member/dashbord" style={styles.navLink}>Dashboard</Link>
          <Link href="/member/complaints" style={styles.activeNavLink}>Verify Incidents</Link>
          <Link href="/member/eventlist" style={styles.navLink}>Events</Link>
        </nav>
      </aside>

      <main style={styles.main}>
        <h1 style={styles.heading}>Incident Investigation</h1>
        <p style={styles.subHeading}>Review user reports. Verify genuine cases or remove fake entries.</p>

        {loading ? <p>Loading reports...</p> : (
          <div style={styles.grid}>
            {incidents.map((item) => (
              <div key={item.id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <span style={styles.typeBadge}>{item.type}</span>
                  <span style={styles.date}>{item.incident_date}</span>
                </div>
                <div style={styles.cardBody}>
                  <h4 style={styles.location}>📍 {item.location}</h4>
                  <p style={styles.description}>{item.description}</p>
                  
                  <div style={styles.metaInfo}>
                    <span><strong>Reported By:</strong> {item.user_id_proof}</span><br/>
                    <span><strong>Evidence:</strong> {item.evidence_paths ? "📸 Files Attached" : "None"}</span>
                  </div>

                  <div style={styles.actions}>
                    <button onClick={() => handleAction(item.id, 'True')} style={styles.btnTrue}>✅ Verify (True)</button>
                    <button onClick={() => handleAction(item.id, 'Fake')} style={styles.btnFake}>🗑️ Delete (Fake)</button>
                  </div>
                </div>
              </div>
            ))}
            {incidents.length === 0 && <p style={styles.empty}>No new incidents to investigate.</p>}
          </div>
        )}
      </main>
    </div>
  );
}

const styles: any = {
  container: { display: 'flex', minHeight: '100vh', background: '#f4f7f6', fontFamily: "'Inter', sans-serif" },
  sidebar: { width: '260px', background: '#1b2e24', color: 'white', padding: '30px' },
  logo: { fontSize: '24px', fontWeight: 'bold', marginBottom: '40px' },
  navStack: { display: 'flex', flexDirection: 'column', gap: '10px' },
  navLink: { color: 'rgba(255,255,255,0.7)', textDecoration: 'none', padding: '12px', borderRadius: '8px' },
  activeNavLink: { background: 'rgba(163, 177, 138, 0.2)', color: '#A3B18A', padding: '12px', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none' },
  main: { flex: 1, padding: '40px' },
  heading: { color: '#1b2e24', fontSize: '28px', marginBottom: '5px' },
  subHeading: { color: '#666', marginBottom: '30px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px' },
  card: { background: 'white', borderRadius: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #eee', overflow: 'hidden' },
  cardHeader: { padding: '15px', background: '#fafafa', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' },
  typeBadge: { background: '#e8f5e9', color: '#2d6a4f', padding: '3px 8px', borderRadius: '5px', fontSize: '11px', fontWeight: 'bold' },
  date: { fontSize: '11px', color: '#999' },
  cardBody: { padding: '20px' },
  location: { margin: '0 0 10px 0', fontSize: '16px' },
  description: { fontSize: '14px', color: '#555', lineHeight: '1.5', height: '45px', overflow: 'hidden' },
  metaInfo: { marginTop: '15px', padding: '10px', background: '#f9f9f9', borderRadius: '8px', fontSize: '12px' },
  actions: { display: 'flex', gap: '10px', marginTop: '20px' },
  btnTrue: { flex: 1, background: '#2d6a4f', color: 'white', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  btnFake: { flex: 1, background: '#fee2e2', color: '#991b1b', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  empty: { textAlign: 'center', gridColumn: '1/-1', padding: '50px', color: '#888' }
};