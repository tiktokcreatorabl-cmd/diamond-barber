'use client';
import { useEffect, useRef } from 'react';
import { revealSection } from '@/lib/gsap-utils';

export default function QuoteBand() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{
      padding: '80px 32px', background: '#0d0d0d',
      borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a',
    }}>
      <div data-reveal="fade" style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display:'flex', alignItems:'center', gap:20, justifyContent:'center', marginBottom:32 }}>
          <div style={{ flex:1, height:1, background:'linear-gradient(90deg,transparent,rgba(201,168,76,0.3))' }}/>
          <span style={{ color:'#c9a84c', fontSize:12 }}>◆</span>
          <div style={{ flex:1, height:1, background:'linear-gradient(90deg,rgba(201,168,76,0.3),transparent)' }}/>
        </div>

        {/* Google rating */}
        <div style={{ display:'flex', alignItems:'center', gap:8, justifyContent:'center', marginBottom:24 }}>
          {Array.from({length:5}).map((_,i) => (
            <span key={i} style={{ color:'#c9a84c', fontSize:18 }}>★</span>
          ))}
          <span style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300, color:'#5a5040', marginLeft:8 }}>
            4.415 valoraciones en Google Maps
          </span>
        </div>

        <blockquote style={{
          fontFamily:'var(--font-playfair,Georgia,serif)',
          fontSize:'clamp(24px,3.5vw,42px)', fontWeight:700, fontStyle:'italic',
          lineHeight:1.25, color:'#f0e8d8', margin:'0 0 24px',
        }}>
          "La mejor barbería de Sant Cugat, sin duda."
        </blockquote>

        <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300, color:'#3a3028', letterSpacing:'0.04em' }}>
          — uno de nuestros 4.415 clientes satisfechos en Google
        </p>
      </div>
    </section>
  );
}
