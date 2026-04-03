import React from 'react';

const CowProtection = () => {
  const styles = {
    main: { fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' },
    hero: { height: '300px', backgroundColor: '#ffd580', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundImage: 'url("https://images.unsplash.com/photo-1549313861-33587f3d2956?w=1200")', backgroundSize: 'cover', backgroundPosition: 'center' },
    overlay: { backgroundColor: 'rgba(0,0,0,0.4)', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    content: { maxWidth: '800px', margin: '50px auto', padding: '0 20px' },
    infoSection: { backgroundColor: '#fff', border: '1px solid #eee', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' },
    list: { listStyleType: 'none', padding: '0' },
    listItem: { padding: '10px 0', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center' }
  };

  return (
    <div style={styles.main}>
      <div style={styles.hero}>
        <div style={styles.overlay}>
          <h1 style={{ color: 'white', fontSize: '48px', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Cow Welfare</h1>
        </div>
      </div>

      <div style={styles.content}>
        <div style={styles.infoSection}>
          <h2 style={{ color: '#d35400' }}>Why Protect Cows?</h2>
          <p style={{ fontSize: '18px', color: '#555' }}>
            In our ecosystem, cows play a vital role. From organic farming (manure) to providing nutrition, they are a backbone of sustainable living. However, urban stray cows face severe issues like eating plastic waste.
          </p>
          
          <h3 style={{ marginTop: '30px' }}>What You Can Do:</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>🟢 <strong>Don't use plastic:</strong> Never throw food leftovers in plastic bags.</li>
            <li style={styles.listItem}>🟢 <strong>Report Injury:</strong> Use our reporting tool if you see an abandoned or sick cow.</li>
            <li style={styles.listItem}>🟢 <strong>Donate Fodder:</strong> Support local verified Gaushalas.</li>
          </ul>

          <div style={{ marginTop: '30px', padding: '20px', background: '#f8f9fa', borderRadius: '10px' }}>
            <h4>Legal Fact:</h4>
            <p style={{ fontSize: '14px' }}>Under the Prevention of Cruelty to Animals Act, harming or neglecting animals is a punishable offense. Our system helps report these violations directly.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CowProtection;