"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PlantationHub() {
    const [liveEvents, setLiveEvents] = useState<any[]>([]);
    const [msg, setMsg] = useState("");

    // Load Live Events for Volunteering
    useEffect(() => {
        fetch("http://localhost/eco-backend/admin/getEvents.php")
            .then(res => res.json())
            .then(data => setLiveEvents(data))
            .catch(err => console.error("Error:", err));
    }, []);

    // ONE FUNCTION for both Organize (Event) and Volunteer (Join)
    const handleRequest = async (type: string, refId: number | null = null, formData: any = null) => {
        const payload = {
            type: type, // 'Event' or 'Volunteer'
            reference_id: refId,
            details: formData // Only used for 'Event' type
        };

        const res = await fetch("http://localhost/eco-backend/user/submit_request.php", {
            method: "POST",
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        
        if(data.success) {
            setMsg(type === 'Event' ? "Proposal sent to Admin!" : "Volunteer request sent!");
            if(type === 'Volunteer') alert("Request submitted to Admin.");
        }
    };

    return (
        <div style={s.page}>
            <header style={s.hero}>
                <h1 style={{fontSize: '4rem'}}>Plantation & R&D Hub</h1>
                <p>Propose a new drive or volunteer for active ones.</p>
            </header>

            <div style={s.mainGrid}>
                {/* FORM: ORGANIZE (Adds to 'requests' table) */}
                <div style={s.card}>
                    <h2 style={s.h2}>Organize a Drive</h2>
                    {msg && <div style={s.alert}>{msg}</div>}
                    <form onSubmit={(e: any) => {
                        e.preventDefault();
                        const fd = new FormData(e.target);
                        handleRequest('Event', null, Object.fromEntries(fd));
                        e.target.reset();
                    }} style={s.form}>
                        <input name="title" type="text" placeholder="Event Title" style={s.input} required />
                        <input name="location" type="text" placeholder="Location" style={s.input} required />
                        <input name="date" type="date" style={s.input} required />
                        <textarea name="description" placeholder="Describe your plan..." style={s.textarea} required />
                        <button type="submit" style={s.btnPrimary}>Submit Proposal</button>
                    </form>
                </div>

                {/* LIST: VOLUNTEER (Adds to 'requests' table with reference_id) */}
                <div style={s.card}>
                    <h2 style={s.h2}>Active Events</h2>
                    {liveEvents.map((ev, i) => (
                        <div key={i} style={s.eventRow}>
                            <div>
                                <strong>{ev.title}</strong>
                                <p style={{margin:0, fontSize: '13px'}}>📍 {ev.location} | 📅 {ev.date}</p>
                            </div>
                            <button onClick={() => handleRequest('Volunteer', ev.id)} style={s.btnSec}>Join</button>
                        </div>
                    ))}
                </div>
            </div>

            {/* R&D LONG INFO SECTION */}
            <section style={s.rndSection}>
                <h2 style={{textAlign: 'center', fontSize: '3rem', marginBottom: '40px'}}>Plantation R&D</h2>
                <div style={s.rndBlock}>
                    <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800" style={s.rndImg} alt="Miyawaki" />
                    <div style={{flex: 1}}>
                        <h3>Miyawaki Method</h3>
                        <p>Our research focuses on 10x faster growth by planting native saplings in ultra-high density. This triggers natural competition and creates a self-sustaining forest canopy in 2 years.</p>
                    </div>
                </div>
                <div style={{...s.rndBlock, flexDirection: 'row-reverse'}}>
                    <img src="https://images.unsplash.com/photo-1500485035515-3eeae1d3972c?w=800" style={s.rndImg} alt="Soil" />
                    <div style={{flex: 1}}>
                        <h3>Soil Biome Restoration</h3>
                        <p>We use microbial inoculants to restore soil health. Before any plantation event, we analyze local nitrogen levels to ensure a 98% survival rate for native trees.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

const s: any = {
    page: { background: '#f9fbf9', color: '#1B2E24' },
    hero: { background: '#1B2E24', color: '#fff', padding: '80px 10%', textAlign: 'center' },
    mainGrid: { display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px', padding: '50px 10%', marginTop: '-60px' },
    card: { background: '#fff', padding: '40px', borderRadius: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' },
    h2: { color: '#1B2E24', marginBottom: '20px' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px' },
    input: { padding: '15px', borderRadius: '10px', border: '1px solid #ddd' },
    textarea: { padding: '15px', borderRadius: '10px', border: '1px solid #ddd', height: '100px' },
    btnPrimary: { background: '#344E41', color: '#fff', border: 'none', padding: '15px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' },
    btnSec: { background: '#A3B18A', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
    eventRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid #eee' },
    alert: { padding: '10px', background: '#dcfce7', color: '#166534', borderRadius: '8px', marginBottom: '15px' },
    rndSection: { padding: '100px 10%' },
    rndBlock: { display: 'flex', gap: '60px', alignItems: 'center', marginBottom: '80px', flexWrap: 'wrap' },
    rndImg: { width: '100%', maxWidth: '500px', borderRadius: '30px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }
};