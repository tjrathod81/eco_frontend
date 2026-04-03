"use client";
import React, { useState } from 'react';

export default function IncidentReport() {
    const [msg, setMsg] = useState("");
    const [uploading, setUploading] = useState(false);
    const [gps, setGps] = useState("");

    // Free Browser-based GPS Capture
    const captureGPS = () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((pos) => {
                setGps(`${pos.coords.latitude}, ${pos.coords.longitude}`);
            }, (err) => alert("GPS Access Denied: " + err.message));
        } else {
            alert("Geolocation not supported.");
        }
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setUploading(true);
        const formData = new FormData(e.target);
        formData.append("gps_coords", gps);

        try {
            const res = await fetch("http://localhost/eco-backend/user/submit_incident.php", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (data.success) {
                setMsg("Report #"+ data.id +" submitted successfully!");
                e.target.reset();
                setGps("");
            } else {
                setMsg("Error: " + data.error);
            }
        } catch (err) {
            setMsg("Server Connection Failed.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div style={s.container}>
            <header style={s.header}>
                <h1 style={{fontSize: '2.8rem', color: '#1B2E24'}}>Incident Report Portal</h1>
                <p>Provide evidence of Animal Cruelty or Illegal Tree Felling.</p>
            </header>

            <form onSubmit={handleSubmit} style={s.form}>
                {msg && <div style={s.alert}>{msg}</div>}

                {/* REPORTER & GPS */}
                <div style={s.section}>
                    <h3 style={s.h3}>1. Reporter & Location</h3>
                    <input name="user_id_proof" placeholder="Your ID Proof No (Aadhar/Voter)" style={s.input} required />
                    <input name="user_address" placeholder="Your Home Address" style={s.input} required />
                    
                    <div style={{display: 'flex', gap: '10px', marginBottom: '15px'}}>
                        <input value={gps} placeholder="GPS Coordinates" style={{...s.input, flex: 1, marginBottom: 0}} readOnly />
                        <button type="button" onClick={captureGPS} style={s.gpsBtn}>📍 Get GPS</button>
                    </div>
                    <textarea name="incident_location" placeholder="Full Incident Address (Street, Landmark, City)" style={s.textarea} required />
                </div>

                {/* WITNESS SECTION */}
                <div style={s.section}>
                    <h3 style={s.h3}>2. Witness Details</h3>
                    <input name="w_name" placeholder="Witness Full Name" style={s.input} />
                    <div style={{display: 'flex', gap: '10px'}}>
                        <input name="w_phone" placeholder="Witness Phone" style={s.input} />
                        <input name="w_id" placeholder="Witness ID No" style={s.input} />
                    </div>
                </div>

                {/* CRIME DETAILS */}
                <div style={s.section}>
                    <h3 style={s.h3}>3. Incident & Proof</h3>
                    <select name="type" style={s.input} required>
                        <option value="Animal Cruelty">Animal Cruelty</option>
                        <option value="Illegal Tree Cutting">Illegal Tree Cutting</option>
                    </select>
                    <div style={{display: 'flex', gap: '10px', marginBottom: '15px'}}>
                        <input name="date" type="date" style={s.input} required />
                        <input name="time" type="time" style={s.input} required />
                    </div>
                    <textarea name="desc" placeholder="Describe the incident..." style={s.textarea} required />
                    
                    <label style={s.label}>Photos (Max 6):</label>
                    <input name="photos[]" type="file" accept="image/*" multiple style={s.input} />
                    
                    <label style={s.label}>Videos (Max 2):</label>
                    <input name="videos[]" type="file" accept="video/*" multiple style={s.input} />
                </div>

                <button type="submit" disabled={uploading} style={s.submitBtn}>
                    {uploading ? "Processing Evidence..." : "Submit Formal Report"}
                </button>
            </form>
        </div>
    );
}

const s: any = {
    container: { padding: '60px 10%', background: '#f4f7f4', minHeight: '100vh' },
    header: { textAlign: 'center', marginBottom: '40px' },
    form: { maxWidth: '800px', margin: '0 auto', background: '#fff', padding: '40px', borderRadius: '30px', boxShadow: '0 20px 50px rgba(0,0,0,0.06)' },
    section: { marginBottom: '30px', borderBottom: '1px solid #eee', paddingBottom: '20px' },
    h3: { color: '#2d6a4f', fontSize: '1.2rem', marginBottom: '15px' },
    input: { width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', marginBottom: '15px' },
    textarea: { width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', height: '100px', marginBottom: '15px' },
    gpsBtn: { background: '#1b2e24', color: '#fff', border: 'none', borderRadius: '10px', padding: '0 20px', cursor: 'pointer' },
    submitBtn: { width: '100%', padding: '15px', background: '#991b1b', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' },
    label: { display: 'block', fontSize: '12px', color: '#666', marginBottom: '5px' },
    alert: { padding: '15px', background: '#dcfce7', color: '#166534', borderRadius: '10px', textAlign: 'center', marginBottom: '20px' }
};