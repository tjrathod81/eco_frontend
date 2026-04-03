"use client";
import React from 'react';
import Link from 'next/link';


export default function UrbanGardening() {
  return (
    <div style={styles.container}>
      <nav style={styles.nav}><Link href="/education" style={styles.backBtn}>← Back</Link></nav>
      <main style={styles.content}>
        <div style={styles.hero}>
          <div style={styles.icon}>🪴</div>
          <h1 style={styles.title}>Urban Gardening</h1>
          <p style={styles.desc}>Grow organic food in small apartments using balcony gardening tips.</p>
        </div>

        <div style={styles.article}>
          <h2>Maximizing Small Spaces</h2>
          <p>In urban environments, space is the primary constraint. Vertical gardening and container farming are the two most effective methods to produce high yields in limited areas.</p>
          
          
          
          <h3>The Science of Container Drainage</h3>
          <p>Without proper drainage, roots suffocate in stagnant water (root rot). Always ensure your containers have multiple drainage holes and use a "potting mix" rather than garden soil, as soil compacts too easily in pots.</p>

          <div style={styles.infoBox}>
            <h3>5 Best Plants for Beginners:</h3>
            <ul>
              <li><strong>Spinach & Fenugreek:</strong> Grow fast in shallow trays.</li>
              <li><strong>Cherry Tomatoes:</strong> Need 6+ hours of sun and a support stake.</li>
              <li><strong>Mint & Basil:</strong> Perfect for windowsills; easy to propagate.</li>
              <li><strong>Chillies:</strong> Durable and require minimal water once established.</li>
            </ul>
          </div>

          <h2 style={{marginTop: '30px'}}>Sunlight Mapping</h2>
          <p>Before planting, track the sun in your balcony for 3 days. "Full Sun" means 6-8 hours, "Partial Shade" means 3-4 hours. Match your plants to your light availability for success.</p>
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