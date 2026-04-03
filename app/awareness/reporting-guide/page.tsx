import React from 'react';

const ReportingGuide = () => {
  const styles = {
    container: { padding: '40px', fontFamily: 'Arial, sans-serif', lineHeight: '1.6', color: '#333', maxWidth: '900px', margin: '0 auto' },
    header: { backgroundColor: '#1a332d', color: 'white', padding: '60px 20px', textAlign: 'center' as const, borderRadius: '15px', marginBottom: '30px' },
    cardGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '40px' },
    card: { border: '1px solid #ddd', padding: '20px', borderRadius: '12px', backgroundColor: '#f9f9f9', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' },
    iconBox: { fontSize: '30px', marginBottom: '10px' },
    warningBox: { backgroundColor: '#fff3cd', borderLeft: '5px solid #ffc107', padding: '15px', marginTop: '20px', borderRadius: '5px' },
    footerBtn: { display: 'block', width: '200px', margin: '40px auto', padding: '15px', backgroundColor: '#28a745', color: 'white', textAlign: 'center' as const, textDecoration: 'none', borderRadius: '50px', fontWeight: 'bold' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={{ fontSize: '36px', margin: '0' }}>📋 Reporting Guide</h1>
        <p style={{ opacity: 0.8 }}>Help us help them. Follow these steps for a valid report.</p>
      </div>

      <div style={styles.warningBox}>
        <strong>⚠️ Important:</strong> Do not approach dangerous situations. Your safety is our priority. Ensure all photos are clear for verification.
      </div>

      <div style={styles.cardGrid}>
        <div style={styles.card}>
          <div style={styles.iconBox}>📸</div>
          <h3>Photo Evidence</h3>
          <p>Take 2-3 clear photos of the incident. This is required for the Admin to approve your complaint.</p>
        </div>
        <div style={styles.card}>
          <div style={styles.iconBox}>📍</div>
          <h3>Exact Location</h3>
          <p>Note the landmark or street name. Our verification members need to visit the spot.</p>
        </div>
        <div style={styles.card}>
          <div style={styles.iconBox}>🕒</div>
          <h3>Date & Time</h3>
          <p>Mention exactly when you saw the harm or damage occurred.</p>
        </div>
        <div style={styles.card}>
          <div style={styles.iconBox}>📝</div>
          <h3>Description</h3>
          <p>Briefly explain what happened (e.g., "Tree being cut without permit" or "Injured cow near temple").</p>
        </div>
      </div>

      <a href="/report-form" style={styles.footerBtn}>Start Reporting</a>
    </div>
  );
};

export default ReportingGuide;