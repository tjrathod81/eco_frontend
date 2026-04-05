"use client";

import Link from 'next/link';
import React, { useState, useEffect } from 'react';

const MemberEvents: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetching data on click or component load
  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost/eco-backend/member/get_events.php'); 
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error("Error fetching events:", err);
      // Fallback for UI testing
      setEvents([{ id: 1, title: "Sample Event", location: "Bhuj", date: "2026-04-05", status: "Coming soon", description: "Tree plantation drive." }]);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchEvents();
  }, []);

  const requestVolunteers = async (eventTitle: string) => {
    const memberCount = prompt(`How many members are needed for "${eventTitle}"?`);
    if (!memberCount) return;

    const reportMessage = `Member Request: Need ${memberCount} volunteers for the event "${eventTitle}". Please assign accordingly.`;

    try {
      const res = await fetch('http://localhost/eco-backend/member/send_report.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
            message: reportMessage, 
            type: 'Member Request' 
        }),
      });
      const result = await res.json();
      alert("Request sent to Admin Reports!");
    } catch (err) {
      alert("Failed to send request.");
    }
  };

  return (
    <div style={styles.container}>
      {/* Sidebar - Consistent with Dashboard */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>🌿 ECO-GUARD</div>
        <nav style={styles.nav}>
          <Link href="/member/dashbord" style={styles.navLink}>Dashboard</Link>
          <Link href="/member/complaints" style={styles.navLink}>Complaints</Link>
          <Link href="/member/eventlist" style={styles.activeNavLink}>Events List</Link>
          <Link href="/member/reports" style={styles.navLink}>Reports</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        <header style={styles.header}>
          <div style={styles.headerOverlay}>
            <h2>Event Exploration</h2>
            <p>Join or request support for environmental activities</p>
          </div>
        </header>

        <div style={styles.contentArea}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ margin: 0 }}>Upcoming Events</h3>
            <button onClick={fetchEvents} style={styles.refreshBtn}>🔄 Refresh</button>
          </div>
          
          <hr style={{ opacity: 0.1, margin: '20px 0' }} />

          {loading ? (
            <p>Loading events...</p>
          ) : (
            <div style={styles.grid}>
              {events.map((event) => {
                // Check if the event is happening today
                const eventDate = new Date(event.date).toDateString();
                const todayDate = new Date().toDateString();
                const isToday = eventDate === todayDate;

                return (
                  <div key={event.id} style={styles.card}>
                    <div style={styles.cardHeader}>
                      <div style={{display: 'flex', gap: '5px'}}>
                        <span style={{ 
                            ...styles.badge, 
                            backgroundColor: event.status === 'Done' ? '#2ecc71' : '#f1c40f' 
                        }}>
                          {event.status}
                        </span>
                        {/* Show RED badge if the event is today */}
                        {isToday && (
                          <span style={{ ...styles.badge, backgroundColor: '#e74c3c' }}>
                            Today
                          </span>
                        )}
                      </div>
                      <h4 style={{ margin: '10px 0 5px 0', color: '#14261c' }}>{event.title}</h4>
                    </div>
                    <div style={styles.cardBody}>
                      <p style={styles.infoText}>📍 <strong>Location:</strong> {event.location}</p>
                      <p style={styles.infoText}>🗓️ <strong>Date:</strong> {event.date}</p>
                      <p style={styles.descText}>{event.description}</p>
                      
                      <button 
                        onClick={() => requestVolunteers(event.title)} 
                        style={styles.requestBtn}
                      >
                        🙋 Request Volunteers
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { display: 'flex', minHeight: '100vh', backgroundColor: '#f9f9f9', fontFamily: 'Arial, sans-serif' },
  sidebar: { width: '240px', backgroundColor: '#14261c', color: '#fff', padding: '25px', display: 'flex', flexDirection: 'column' },
  logo: { fontSize: '20px', fontWeight: 'bold', marginBottom: '40px', color: '#7fbbad' },
  nav: { display: 'flex', flexDirection: 'column', gap: '8px' },
  navLink: { color: '#888', textDecoration: 'none', padding: '12px', borderRadius: '6px', fontSize: '14px', transition: '0.3s' },
  activeNavLink: { background: '#244032', color: '#fff', textDecoration: 'none', padding: '12px', borderRadius: '6px', fontSize: '14px' },
  main: { flex: 1, padding: '40px' },
  header: { 
    height: '150px', 
    backgroundImage: "url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80')",
    backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '12px', position: 'relative', overflow: 'hidden' 
  },
  headerOverlay: { position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', color: '#fff', padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  contentArea: { marginTop: '30px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' },
  card: { background: '#fff', borderRadius: '10px', border: '1px solid #eee', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', overflow: 'hidden' },
  cardHeader: { padding: '15px', borderBottom: '1px solid #f9f9f9' },
  cardBody: { padding: '15px' },
  badge: { padding: '4px 10px', borderRadius: '20px', fontSize: '0.7rem', color: '#fff', fontWeight: 'bold', textTransform: 'uppercase' },
  infoText: { margin: '5px 0', fontSize: '0.9rem', color: '#444' },
  descText: { fontSize: '0.85rem', color: '#777', marginTop: '10px', lineHeight: '1.4' },
  refreshBtn: { background: '#14261c', color: '#fff', border: 'none', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer' },
  requestBtn: { width: '100%', padding: '10px', marginTop: '15px', background: '#e67e22', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }
};

export default MemberEvents;