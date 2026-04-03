"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function MemberReportPage() {
  const [message, setMessage] = useState("");
  const [type, setType] = useState("General Report");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('http://localhost/eco-backend/member/upload_report.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          message: message, 
          type: type 
        }),
      });

      const result = await res.json();
      if (result.status === "success") {
        alert("Report submitted to Admin!");
        setMessage("");
      } else {
        alert("Error: " + result.error);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to connect to server. Check if Apache is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>🌿 EcoSafe</h2>
        <nav style={styles.navStack}>
          <Link href="/member/dashbord" style={styles.navLink}>Dashboard</Link>
          <Link href="/member/complaints" style={styles.navLink}>Complaints</Link>
          <Link href="/member/eventlist" style={styles.navLink}>Events</Link>
          <Link href="/member/reports" style={styles.activeNavLink}>Send Report</Link>
        </nav>
      </aside>

      <main style={styles.main}>
        <div style={styles.card}>
          <h2 style={{ color: '#1b2e24', marginBottom: '10px' }}>Submit Report</h2>
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '25px' }}>
            Describe the environmental issue or animal welfare concern in detail.
          </p>
          
          <form onSubmit={handleSubmit} style={styles.form}>
            <label style={styles.label}>Category</label>
            <select value={type} onChange={(e) => setType(e.target.value)} style={styles.input}>
              <option value="Animal Protection">Animal Protection</option>
              <option value="Tree Plantation">Tree Plantation</option>
              <option value="Pollution Report">Pollution Report</option>
              <option value="General">General</option>
            </select>

            <label style={styles.label}>Description</label>
            <textarea 
              value={message} 
              onChange={(e) => setMessage(e.target.value)} 
              placeholder="Write your report here..." 
              style={{ ...styles.input, height: '150px', resize: 'none' }} 
              required 
            />

            <button type="submit" disabled={loading} style={styles.submitBtn}>
              {loading ? "Sending..." : "Submit Report"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

const styles: any = {
  container: { display: 'flex', minHeight: '100vh', background: '#f8f9fa', fontFamily: "'Inter', sans-serif" },
  sidebar: { width: '250px', background: '#1b2e24', color: 'white', padding: '30px', boxShadow: '2px 0 10px rgba(0,0,0,0.1)' },
  logo: { fontSize: '24px', marginBottom: '40px', fontWeight: 'bold' },
  navStack: { display: 'flex', flexDirection: 'column', gap: '10px' },
  navLink: { color: 'rgba(255,255,255,0.7)', textDecoration: 'none', padding: '12px', borderRadius: '8px' },
  activeNavLink: { background: 'rgba(163, 177, 138, 0.2)', color: '#A3B18A', padding: '12px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' },
  main: { flex: 1, padding: '40px', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' },
  card: { background: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', width: '100%', maxWidth: '600px', border: '1px solid #eee' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  label: { fontSize: '13px', fontWeight: 'bold', color: '#1b2e24', textTransform: 'uppercase', letterSpacing: '0.5px' },
  input: { padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontSize: '15px', outline: 'none', transition: '0.3s' },
  submitBtn: { padding: '16px', background: '#2d6a4f', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', boxShadow: '0 4px 15px rgba(45, 106, 79, 0.2)' }
};