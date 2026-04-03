"use client";
import React from 'react';
import Link from 'next/link';


export default function Composting() {
  return (
    <div style={styles.container}>
      <nav style={styles.nav}><Link href="/education" style={styles.backBtn}>← Back</Link></nav>
      <main style={styles.content}>
        <div style={styles.hero}>
          <div style={styles.icon}>🍂</div>
          <h1 style={styles.title}>Home Composting</h1>
          <p style={styles.desc}>Turn your kitchen waste into "black gold" for your plants.</p>
        </div>

        <div style={styles.article}>
          <h2>The Aerobic Decomposition Process</h2>
          <p>Composting isn't just "rotting." It's a managed process where aerobic bacteria, fungi, and earthworms break down organic matter into nutrient-rich humus.</p>
          
          
          
          <h3>The Brown to Green Ratio (3:1)</h3>
          <p>For a healthy pile that doesn't smell, you need 3 parts Carbon (Browns) for every 1 part Nitrogen (Greens).</p>

          <div style={styles.infoBox}>
            <p><strong>Greens (Nitrogen):</strong> Nitrogen provides the protein for the "workers" (bacteria) to grow and reproduce.</p>
            <p><strong>Browns (Carbon):</strong> Carbon provides the energy (carbohydrates) for the bacteria to work.</p>
          </div>

          <h3>Troubleshooting Guide:</h3>
          <ul>
            <li><strong>Smells like ammonia?</strong> Too many Greens. Add more dry leaves/cardboard.</li>
            <li><strong>Pile is dry and nothing is happening?</strong> Needs more Greens and a splash of water.</li>
            <li><strong>Attracting flies?</strong> Always bury your food scraps under a thick layer of "Browns."</li>
          </ul>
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