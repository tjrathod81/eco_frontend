import React from 'react';
import Link from 'next/link';

const WasteManagement = () => {
  const styles = {
    page: { fontFamily: '"Segoe UI", Tahoma, sans-serif', color: '#2d3436', lineHeight: '1.8' },
    hero: { background: 'linear-gradient(135deg, #1e3799, #009432)', color: 'white', padding: '100px 20px', textAlign: 'center' as const },
    container: { maxWidth: '1100px', margin: '0 auto', padding: '60px 20px' },
    title: { fontSize: '36px', color: '#009432', borderBottom: '2px solid #eee', paddingBottom: '10px', marginTop: '50px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', margin: '30px 0' },
    box: { padding: '25px', borderRadius: '15px', backgroundColor: '#f1f2f6', border: '1px solid #dfe4ea' },
    statBox: { backgroundColor: '#2f3542', padding: '30px', borderRadius: '20px', color: '#ffa502', marginTop: '40px' },
    table: { width: '100%', borderCollapse: 'collapse' as const, marginTop: '20px' },
    th: { textAlign: 'left' as const, borderBottom: '2px solid #009432', padding: '10px' },
    td: { padding: '10px', borderBottom: '1px solid #eee' }
  };

  return (
    <div style={styles.page}>
      <header style={styles.hero}>
        <h1 style={{fontSize: '50px'}}>Technical Waste Management</h1>
        <p style={{fontSize: '20px', opacity: 0.9}}>A Comprehensive Guide to Circular Economy & Urban Sustainability</p>
      </header>

      <div style={styles.container}>
        <section>
          <h2 style={styles.title}>The Global Waste Crisis: Why it Matters</h2>
          <p>Every year, the world generates 2.01 billion tonnes of municipal solid waste. In India alone, urban areas produce 62 million tonnes of garbage annually. Without proper management, this leads to soil toxicity, groundwater contamination, and animal deaths (especially cattle eating plastic).</p>
          
          <div style={styles.statBox}>
            <h3 style={{margin: 0}}>Did You Know? (Decomposition Timeline)</h3>
            <table style={styles.table}>
              <thead>
                <tr><th style={styles.th}>Material</th><th style={styles.th}>Time to Decompose</th></tr>
              </thead>
              <tbody>
                <tr><td style={styles.td}>Vegetable Scraps</td><td style={styles.td}>5 - 30 Days</td></tr>
                <tr><td style={styles.td}>Paper Folder</td><td style={styles.td}>1 - 3 Months</td></tr>
                <tr><td style={styles.td}>Plastic Bottle</td><td style={styles.td}>450 - 1000 Years</td></tr>
                <tr><td style={styles.td}>Glass Bottle</td><td style={styles.td}>1 Million Years</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 style={styles.title}>Advanced Segregation: The 4-Bin System</h2>
          <p>Moving beyond basic "Wet vs Dry," modern waste management requires a 4-category split to ensure 0% landfill contribution.</p>
          <div style={styles.grid}>
            <div style={{...styles.box, borderLeft: '10px solid #2ecc71'}}>
              <h4 style={{color: '#27ae60'}}>1. Biodegradable (Wet)</h4>
              <p>Food waste, flower remains, and soiled paper. <br/><strong>Action:</strong> Home Composting or Biogas.</p>
            </div>
            <div style={{...styles.box, borderLeft: '10px solid #3498db'}}>
              <h4 style={{color: '#2980b9'}}>2. Non-Biodegradable (Dry)</h4>
              <p>Plastic, metal, glass, and clean paper. <br/><strong>Action:</strong> Sell to local Kabadiwala or Recycle Hubs.</p>
            </div>
            <div style={{...styles.box, borderLeft: '10px solid #e74c3c'}}>
              <h4 style={{color: '#c0392b'}}>3. Domestic Hazardous</h4>
              <p>Diapers, sanitary pads, medicines, and chemicals. <br/><strong>Action:</strong> Wrap in marked paper for specialized incineration.</p>
            </div>
            <div style={{...styles.box, borderLeft: '10px solid #f1c40f'}}>
              <h4 style={{color: '#f39c12'}}>4. E-Waste</h4>
              <p>Wires, old phones, batteries, and circuit boards. <br/><strong>Action:</strong> Drop at authorized E-waste collection centers.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 style={styles.title}>Home Composting Mastery</h2>
          <p>Composting reduces your trash output by 60%. Here is the technical ratio:</p>
          <div style={{backgroundColor: '#f8f9fa', padding: '30px', borderRadius: '15px'}}>
            <h4 style={{marginTop: 0}}>The 2:1 Ratio Rule</h4>
            <p>Maintain <strong>2 parts Brown (Carbon)</strong> to <strong>1 part Green (Nitrogen)</strong>.</p>
            <ul style={{columns: 2}}>
              <li><strong>Greens:</strong> Fruit peels, leafy greens, coffee grounds.</li>
              <li><strong>Browns:</strong> Cardboard bits, dry leaves, sawdust, straw.</li>
            </ul>
            <p><strong>Step-by-Step:</strong> Layer browns first, add greens, sprinkle water (moist like a sponge), and aerate (turn) every 15 days.</p>
          </div>
        </section>
      </div>

      <footer style={{textAlign: 'center', padding: '50px', background: '#f1f2f6'}}>
        <Link href="/education" style={{color: '#009432', fontWeight: 'bold', textDecoration: 'none'}}>← Back to Education Portal</Link>
      </footer>
    </div>
  );
};

export default WasteManagement;