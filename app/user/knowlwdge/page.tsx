"use client";

import React from 'react';
import Link from 'next/link';

const styles = {
    container: { fontFamily: "'Poppins', sans-serif", backgroundColor: '#fff', color: '#1b4332', overflowX: 'hidden' as 'hidden' },
    hero: { 
        height: '50vh', 
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2000")',
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff', textAlign: 'center' as 'center'
    },
    section: { padding: '80px 10%' },
    article: { marginBottom: '120px', borderBottom: '1px solid #eee', paddingBottom: '60px' },
    tag: { backgroundColor: '#e1eedd', color: '#1b4332', padding: '6px 18px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' as 'bold', marginBottom: '20px', display: 'inline-block' },
    h2: { fontSize: '3.5rem', marginBottom: '25px', fontWeight: '800', lineHeight: '1.2' },
    p: { fontSize: '1.25rem', lineHeight: '1.9', color: '#444', marginBottom: '25px' },
    img: { width: '100%', height: '550px', objectFit: 'cover' as 'cover', borderRadius: '35px', marginBottom: '35px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' },
    link: { color: '#2d6a4f', fontWeight: 'bold' as 'bold', textDecoration: 'underline', fontSize: '1.1rem', cursor: 'pointer' },
    footer: { padding: '100px 10%', textAlign: 'center' as 'center', backgroundColor: '#1b4332', color: '#fff' }
};

export default function MegaKnowledgeHub() {
    return (
        <div style={styles.container}>
            <header style={styles.hero}>
                <h1 style={{ fontSize: '5rem' }}>Global Protection Archive</h1>
            </header>

            <section style={styles.section}>

                {/* --- ANIMAL AWARENESS ARTICLES --- */}
                
                <div style={styles.article}>
                    <span style={styles.tag}>Animal Sentience</span>
                    <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1500" style={styles.img} alt="Animal Eye" />
                    <h2 style={styles.h2}>The Science of Animal Emotions</h2>
                    <p style={styles.p}>Modern biology confirms that animals experience complex grief, joy, and trauma. Protecting strays is a matter of neurological health, not just kindness.</p>
                    <a href="https://www.psychologytoday.com/intl/blog/animal-emotions" target="_blank" style={styles.link}>Read Article: Do Animals Have Personalities? →</a>
                </div>

                <div style={styles.article}>
                    <span style={styles.tag}>Stray Welfare</span>
                    <img src="https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=1500" style={styles.img} alt="Stray Dog" />
                    <h2 style={styles.h2}>Urban Coexistence: Sharing Cities with Strays</h2>
                    <p style={styles.p}>As cities expand, stray populations are pushed to the brink. Learn the latest strategies for humane sterilization and community feeding programs.</p>
                    <a href="https://www.worldanimalprotection.org/our-work/animals-communities" target="_blank" style={styles.link}>Read Article: Protecting Community Animals →</a>
                </div>

                <div style={styles.article}>
                    <span style={styles.tag}>Cow Protection</span>
                    <img src="https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=1500" style={styles.img} alt="Indian Cow" />
                    <h2 style={styles.h2}>The Ecological Footprint of Indigenous Cattle</h2>
                    <p style={styles.p}>Indigenous cows are vital for soil health. Their biology supports zero-budget natural farming, making cow protection an environmental necessity.</p>
                    <a href="https://www.thehindu.com/sci-tech/agriculture/saving-the-indigenous-cow/article24546452.ece" target="_blank" style={styles.link}>Read Article: Why Saving Native Breeds Matters →</a>
                </div>

                {/* --- TREE PROTECTION ARTICLES --- */}

                <div style={styles.article}>
                    <span style={styles.tag}>Tree Protection</span>
                    <img src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1500" style={styles.img} alt="Old Tree" />
                    <h2 style={styles.h2}>The "Wood Wide Web": How Trees Talk</h2>
                    <p style={styles.p}>Trees communicate through underground fungal networks. When you cut one tree, you damage the communication of an entire forest block.</p>
                    <a href="https://www.smithsonianmag.com/science-nature/the-whispering-trees-180968084/" target="_blank" style={styles.link}>Read Article: Do Trees Have a Social Network? →</a>
                </div>

                <div style={styles.article}>
                    <span style={styles.tag}>Urban Forestry</span>
                    <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1500" style={styles.img} alt="Green City" />
                    <h2 style={styles.h2}>Miyawaki Method: Tiny Forests, Big Impact</h2>
                    <p style={styles.p}>Learn how to grow a 100-year-old forest in just 10 years within your own backyard using Japanese botanical secrets.</p>
                    <a href="https://www.nationalgeographic.com/environment/article/tiny-forests-around-the-world" target="_blank" style={styles.link}>Read Article: The Tiny Forest Revolution →</a>
                </div>

                <div style={styles.article}>
                    <span style={styles.tag}>Botanical Heritage</span>
                    <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1500" style={styles.img} alt="Ancient Tree" />
                    <h2 style={styles.h2}>Peepal & Banyan: The 24-Hour Oxygen Generators</h2>
                    <p style={styles.p}>Discover why these native giants are worshipped as life-givers. Their unique CAM pathway allows for nocturnal oxygen release.</p>
                    <a href="https://indiabiodiversity.org/species/show/31333" target="_blank" style={styles.link}>Read Article: Biological Profile of Ficus Religiosa →</a>
                </div>

                {/* --- ECO PROTECTION ARTICLES --- */}

                <div style={styles.article}>
                    <span style={styles.tag}>Waste Management</span>
                    <img src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1500" style={styles.img} alt="Recycling" />
                    <h2 style={styles.h2}>The Poison in Our Soil: Toxic Leaching</h2>
                    <p style={styles.p}>When waste is dumped illegally, it poisons the very earth that feeds us. Learn how microplastics are entering our food chain.</p>
                    <a href="https://www.unep.org/news-and-stories/story/plastic-pollution-problem-you-can-see" target="_blank" style={styles.link}>Read Article: The Visible Plastic Crisis →</a>
                </div>

                <div style={styles.article}>
                    <span style={styles.tag}>Water Conservation</span>
                    <img src="https://images.unsplash.com/photo-1500485035515-3eeae1d3972c?q=80&w=1500" style={styles.img} alt="Clean Water" />
                    <h2 style={styles.h2}>Sponge Cities: Fighting Floods with Nature</h2>
                    <p style={styles.p}>Protecting open green ground is the only way to recharge our groundwater and prevent city-wide flooding.</p>
                    <a href="https://www.nature.org/en-us/what-we-do/our-priorities/protect-water-and-land/" target="_blank" style={styles.link}>Read Article: Global Water Protection →</a>
                </div>

            </section>

            <footer style={styles.footer}>
                <h2 style={{ fontSize: '3rem', marginBottom: '30px' }}>Join the Guard</h2>
                <Link href="/user/dashboard">
                    <button style={{ padding: '20px 60px', borderRadius: '50px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: '#fff', color: '#1b4332' }}>
                        Return to Dashboard
                    </button>
                </Link>
            </footer>
        </div>
    );
}