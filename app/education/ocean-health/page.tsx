"use client";
import React from 'react';
import Link from 'next/link';


export default function OceanHealth() {
  return (
    <div style={styles.container}>
      <nav style={styles.nav}><Link href="/education" style={styles.backBtn}>← Back</Link></nav>
      <main style={styles.content}>
        <div style={styles.hero}>
          <div style={styles.icon}>🌊</div>
          <h1 style={styles.title}>Ocean Protection</h1>
          <p style={styles.desc}>Understanding the impact of microplastics on marine ecosystems.</p>
        </div>

        <div style={styles.article}>
          <h2>The Life Cycle of Microplastics</h2>
          <p>Microplastics are tiny plastic pieces less than 5mm long. They come from two sources: "Primary" (microbeads in soaps) and "Secondary" (the breakdown of larger bottles, bags, and fishing nets).</p>
          
          

          <h3>Bioaccumulation in Humans</h3>
          <p>When plankton ingest microplastics, the toxins enter the food chain. Smaller fish eat plankton, larger fish eat the smaller fish, and eventually, these microplastics find their way into human diets through seafood and salt.</p>

          <div style={styles.infoBox}>
            <h3>How to Take Immediate Action:</h3>
            <ol>
              <li><strong>Say No to Microbeads:</strong> Check your face wash and toothpaste for polyethylene (PE).</li>
              <li><strong>Wash Synthetic Clothes Less:</strong> Synthetic fibers shed millions of plastic microfibers in the laundry.</li>
              <li><strong>Support Circular Economy:</strong> Buy products designed to be reused or truly composted.</li>
            </ol>
          </div>
          
          <p style={{marginTop: '20px'}}>Over 8 million tons of plastic enter our oceans every year. If we don't act, by 2050, there will be more plastic in the ocean than fish by weight.</p>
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