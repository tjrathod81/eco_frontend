"use client";
import React from 'react';
import Link from 'next/link';


export default function WaterSaving() {
  return (
    <div style={styles.container}>
      <nav style={styles.nav}><Link href="/education" style={styles.backBtn}>← Back</Link></nav>
      <main style={styles.content}>
        <div style={styles.hero}>
          <div style={styles.icon}>💧</div>
          <h1 style={styles.title}>Water Conservation</h1>
          <p style={styles.desc}>Methods for rainwater harvesting and reducing household water waste.</p>
        </div>
        <div style={styles.article}>
          <h2>The Rainwater Harvesting Process</h2>
          <p>Rainwater harvesting is the collection and storage of rain, rather than allowing it to run off. It is a sustainable way to provide water for gardening, toilets, and even drinking if filtered correctly.</p>
          <div style={styles.infoBox}>
            <h3>3 Core Steps:</h3>
            <ul>
              <li><strong>Catchment:</strong> Using your roof surface to collect clean rain.</li>
              <li><strong>Conveyance:</strong> Gutters and downspouts moving water to storage.</li>
              <li><strong>Filtration:</strong> Removing debris before it enters the tank.</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
const styles: any = {
  container: { background: '#fff', minHeight: '100vh', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", color: '#333' },
  nav: { padding: '20px 40px', borderBottom: '1px solid #eee', background: '#fff', position: 'sticky', top: 0, zIndex: 10 },
  backBtn: { color: '#2d6a4f', textDecoration: 'none', fontWeight: 'bold', fontSize: '14px' },
  content: { maxWidth: '850px', margin: '0 auto', padding: '60px 25px' },
  hero: { textAlign: 'center', marginBottom: '50px', paddingBottom: '30px', borderBottom: '1px solid #f0f0f0' },
  icon: { fontSize: '90px', marginBottom: '15px' },
  title: { fontSize: '48px', color: '#1b2e24', margin: '0 0 15px 0', letterSpacing: '-1px' },
  desc: { fontSize: '20px', color: '#666', maxWidth: '600px', margin: '0 auto', lineHeight: '1.5' },
  article: { lineHeight: '1.8', fontSize: '18px', color: '#444' },
  infoBox: { background: '#f0fdf4', padding: '30px', borderRadius: '20px', borderLeft: '8px solid #2d6a4f', marginTop: '40px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }
};