import React from 'react';
import Link from 'next/link';

const AwarenessHub = () => {
  const styles = {
    container: { fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' },
    header: { backgroundColor: '#065f46', color: 'white', padding: '60px 20px', textAlign: 'center' as const },
    nav: { padding: '15px', backgroundColor: 'white', display: 'flex', gap: '20px', justifyContent: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
    section: { maxWidth: '1100px', margin: '40px auto', padding: '0 20px' },
    card: { display: 'flex', backgroundColor: 'white', borderRadius: '20px', overflow: 'hidden', marginBottom: '30px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', border: '1px solid #eee' },
    cardContent: { padding: '40px', flex: 1 },
    tag: { backgroundColor: '#ecfdf5', color: '#065f46', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', marginBottom: '10px', display: 'inline-block' },
    btn: { backgroundColor: '#059669', color: 'white', padding: '12px 25px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block', marginTop: '20px' }
  };

  return (
    <div style={styles.container}>
      
      <header style={styles.header}>
        <h1 style={{fontSize: '40px'}}>Awareness Campaigns</h1>
        <p>Stay informed. Take action. Save our planet and its creatures.</p>
      </header>

      <main style={styles.section}>
        {/* Campaign 1: Cow Protection */}
        <div style={styles.card}>
          <div style={styles.cardContent}>
            <span style={styles.tag}>ANIMAL WELFARE</span>
            <h2>Gau Seva: Protect Our Sacred Cows</h2>
            <p style={{color: '#666', lineHeight: '1.6'}}>Learn about the dangers of plastic ingestion and how to support local gaushalas to ensure every cow has a safe home.</p>
            <Link href="/awareness/cow-protection" style={styles.btn}>View Cow Protection Guide</Link>
          </div>
          <img src="https://images.unsplash.com/photo-1549313861-33587f3d2956?w=1200" alt="Cow" style={{width: '350px', objectFit: 'cover'}} />
        </div>

        {/* Campaign 2: Reporting Awareness */}
        <div style={styles.card}>
          <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400" alt="Law" style={{width: '350px', objectFit: 'cover'}} />
          <div style={styles.cardContent}>
            <span style={{...styles.tag, backgroundColor: '#fff7ed', color: '#c2410c'}}>REPORTING SYSTEM</span>
            <h2>Reporting Harm & Cruelty</h2>
            <p style={{color: '#666', lineHeight: '1.6'}}>Knowledge is power. Learn how to legally and safely report environmental damage or animal harm through our verified system.</p>
            <Link href="/awareness/reporting-guide" style={{...styles.btn, backgroundColor: '#ea580c'}}>Read Reporting Guide</Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AwarenessHub;