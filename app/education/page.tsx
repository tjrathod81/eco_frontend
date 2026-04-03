"use client";
import React, { useState } from 'react';
import Link from 'next/link';

const EducationHub = () => {
  const [search, setSearch] = useState("");

  const modules = [
    { id: 'tree', title: "Tree Plantation", icon: "🌳", desc: "Tutorials on soil, native species, and long-term sapling maintenance.", link: "/education/tree-plantation", category: "Forestry" },
    { id: 'waste', title: "Waste Management", icon: "♻️", desc: "Reduce plastic usage and properly dispose of harmful materials.", link: "/education/waste-management", category: "Recycling" },
    { id: 'animal', title: "Animal First Aid", icon: "🩹", desc: "Basic steps to help an injured animal before the rescue team arrives.", link: "/education/animal-first-aid", category: "Wildlife" },
    { id: 'water', title: "Water Conservation", icon: "💧", desc: "Methods for rainwater harvesting and reducing household water waste.", link: "/education/water-saving", category: "Resources" },
    { id: 'solar', title: "Renewable Energy", icon: "☀️", desc: "Introduction to solar DIY kits and switching to green energy at home.", link: "/education/solar-energy", category: "Energy" },
    { id: 'garden', title: "Urban Gardening", icon: "🪴", desc: "Grow organic food in small apartments using balcony gardening tips.", link: "/education/urban-gardening", category: "Food" },
    { id: 'compost', title: "Home Composting", icon: "🍂", desc: "Turn your kitchen waste into \"black gold\" for your plants.", link: "/education/composting", category: "Recycling" },
    { id: 'ocean', title: "Ocean Protection", icon: "🌊", desc: "Understanding the impact of microplastics on marine ecosystems.", link: "/education/ocean-health", category: "Wildlife" },
    { id: 'climate', title: "Climate Science", icon: "🌎", desc: "A beginner's guide to carbon footprints and global warming impacts.", link: "/education/climate-science", category: "Science" },
  ];

  const filteredModules = modules.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={styles.main}>
      {/* 1. HERO SECTION */}
      <header style={styles.hero}>
        <div style={{maxWidth: '800px', margin: '0 auto'}}>
            <h1 style={styles.mainHeading}>Knowledge Center</h1>
            <p style={styles.subHeading}>Master the knowledge needed to protect the Earth.</p>
            
            {/* SEARCH BAR */}
            <div style={styles.searchContainer}>
                <input 
                    type="text" 
                    placeholder="🔍 Search for a skill (e.g. Solar, Water...)" 
                    style={styles.searchInput}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
        </div>
      </header>

      {/* 3. EDUCATION GRID */}
      <div style={styles.grid}>
        {filteredModules.map((m) => (
          <div key={m.id} style={styles.eduCard}>
            <div style={styles.cardHeader}>
                <div style={styles.icon}>{m.icon}</div>
                <span style={styles.badge}>{m.category}</span>
            </div>
            <h2 style={styles.cardTitle}>{m.title}</h2>
            <p style={styles.cardDesc}>{m.desc}</p>
            <Link href={m.link} style={styles.subLink}>Open Course →</Link>
          </div>
        ))}
      </div>
      
      {/* 4. FOOTER CALL TO ACTION */}
      <div style={styles.footerCta}>
          <h2 style={{color: '#166534'}}>Missing a topic?</h2>
          <p>Suggest a new course for our community to learn.</p>
          <button style={styles.suggestBtn}>Submit Suggestion</button>
      </div>
    </div>
  );
};

// --- MODERN STYLES ---
const styles: any = {
  main: { fontFamily: "'Inter', sans-serif", backgroundColor: '#fcfdfc', minHeight: '100vh' },
  hero: { padding: '100px 20px', textAlign: 'center', background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)' },
  mainHeading: { fontSize: '56px', color: '#14532d', fontWeight: '900', marginBottom: '15px' },
  subHeading: { fontSize: '22px', color: '#3f6212', marginBottom: '40px' },
  
  searchContainer: { position: 'relative', maxWidth: '600px', margin: '0 auto' },
  searchInput: { width: '100%', padding: '18px 30px', borderRadius: '50px', border: '1px solid #bbf7d0', fontSize: '16px', outline: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' },

  statsBar: { display: 'flex', justifyContent: 'center', gap: '50px', padding: '25px', background: 'white', borderBottom: '1px solid #eee' },
  statItem: { fontSize: '14px', color: '#666', textTransform: 'uppercase', letterSpacing: '1px' },

  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '60px auto', padding: '0 20px' },
  
  eduCard: { 
    background: 'white', 
    border: '1px solid #f1f1f1', 
    borderRadius: '24px', 
    padding: '35px', 
    transition: '0.3s transform',
    boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
    cursor: 'pointer'
  },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  badge: { fontSize: '11px', background: '#f0fdf4', color: '#166534', padding: '4px 12px', borderRadius: '10px', fontWeight: 'bold' },
  icon: { fontSize: '45px' },
  cardTitle: { fontSize: '24px', color: '#1a2e05', margin: '0 0 10px 0' },
  cardDesc: { color: '#4b5563', lineHeight: '1.6', marginBottom: '25px', height: '50px' },
  subLink: { color: '#16a34a', fontWeight: 'bold', textDecoration: 'none', fontSize: '16px', display: 'inline-block' },

  footerCta: { textAlign: 'center', padding: '80px 20px', background: '#f8fafc', borderTop: '1px solid #eee' },
  suggestBtn: { background: '#166534', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer', marginTop: '15px' }
};

export default EducationHub;