import React from 'react';
import Link from 'next/link';

const AnimalFirstAid = () => {
  const styles = {
    page: { fontFamily: 'Helvetica, Arial, sans-serif', color: '#2d3436', lineHeight: '1.6' },
    hero: { background: '#eb4d4b', color: 'white', padding: '80px 20px', textAlign: 'center' as const },
    container: { maxWidth: '1000px', margin: '0 auto', padding: '60px 20px' },
    subHeader: { color: '#eb4d4b', fontSize: '28px', marginTop: '40px' },
    card: { backgroundColor: '#fff', border: '1px solid #eee', padding: '25px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', marginBottom: '30px' },
    infoList: { display: 'flex', flexDirection: 'column' as const, gap: '15px', marginTop: '20px' },
    highlight: { fontWeight: 'bold', color: '#c0392b' },
    lawBox: { backgroundColor: '#2d3436', color: '#dff9fb', padding: '40px', borderRadius: '25px', marginTop: '60px' }
  };

  return (
    <div style={styles.page}>
      <header style={styles.hero}>
        <h1>Advanced Animal First Aid</h1>
        <p>Expert-level emergency care for street animals and livestock.</p>
      </header>

      <div style={styles.container}>
        <section>
          <h2 style={styles.subHeader}>Primary Assessment: The ABC Check</h2>
          <p>Before acting, quickly evaluate the animal's vitals using the ABC method:</p>
          <div style={styles.infoList}>
            <div style={styles.card}>
              <span style={styles.highlight}>A - AIRWAY:</span> Check if the mouth is clear. Look for choking hazards like plastic or bones.
            </div>
            <div style={styles.card}>
              <span style={styles.highlight}>B - BREATHING:</span> Watch the chest. A healthy dog/cat breaths 15-30 times per minute. Rapid panting indicates shock or heatstroke.
            </div>
            <div style={styles.card}>
              <span style={styles.highlight}>C - CIRCULATION:</span> Check the gums. They should be pink. If they are white or blue, the animal is in critical shock.
            </div>
          </div>
        </section>

        <section>
          <h2 style={styles.subHeader}>Specific Emergency Procedures</h2>
          
          <h3>1. Treatment for Maggot Wounds</h3>
          <p>Common in stray dogs and cattle. <strong>Never</strong> try to wash it with water immediately. <br/>
          <strong>Action:</strong> Apply <em>Turpentine oil</em> or <em>Lorexane cream</em> to the wound using a cotton swab. This suffocates the maggots. Once the wound is clean, apply antiseptic like Betadine.</p>

          <h3>2. Dealing with Fractures</h3>
          <p>If an animal is hit by a vehicle: <br/>
          <strong>Action:</strong> Do not move the animal unless necessary. Use a flat wooden board or a stiff blanket as a stretcher to prevent spinal damage. Do not try to wrap a splint yourself unless trained—you might worsen the break.</p>

          <h3>3. Acidosis in Cows</h3>
          <p>Occurs when cows eat high-carbohydrate waste (like cooked rice/rotis in large amounts). <br/>
          <strong>Symptoms:</strong> Bloated stomach on the left side, inability to stand. <br/>
          <strong>Action:</strong> Immediately call a vet. Keep the cow standing if possible.</p>
        </section>

        <section style={styles.lawBox}>
          <h2 style={{color: '#ff7675'}}>⚖️ Legal Empowerment (Prevention of Cruelty)</h2>
          <p>As a reporter, you are protected by the law. Here are the key sections you should know for your IT project database:</p>
          <ul>
            <li><strong>Section 11(1):</strong> Defines various forms of cruelty (beating, overworking, abandoning).</li>
            <li><strong>Indian Penal Code 428 & 429:</strong> Killing, poisoning, or maiming an animal is a cognizable offense with up to 5 years of jail.</li>
            <li><strong>The "Good Samaritan" Rule:</strong> You cannot be harassed for helping an injured animal or bringing it to a clinic.</li>
          </ul>
        </section>

        <section style={{marginTop: '50px'}}>
          <h2 style={styles.subHeader}>The Emergency Kit List</h2>
          <p>Every volunteer should have a basic kit ready:</p>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px'}}>
            <ul style={{background: '#fef2f2', padding: '20px', borderRadius: '10px'}}>
              <li>Betadine / Antiseptic Liquid</li>
              <li>Sterile Gauze & Cotton</li>
              <li>Turpentine Oil (for maggots)</li>
            </ul>
            <ul style={{background: '#fef2f2', padding: '20px', borderRadius: '10px'}}>
              <li>Old blankets (for stretchers)</li>
              <li>Oral Rehydration Salts (ORS)</li>
              <li>Gloves & Muzzles (safety)</li>
            </ul>
          </div>
        </section>
      </div>

      <footer style={{textAlign: 'center', padding: '40px'}}>
        <Link href="/education" style={{color: '#eb4d4b', fontWeight: 'bold', textDecoration: 'none'}}>← Return to Education Dashboard</Link>
      </footer>
    </div>
  );
};

export default AnimalFirstAid;