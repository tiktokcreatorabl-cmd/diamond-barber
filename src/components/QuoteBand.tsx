'use client';
import { useEffect, useRef } from 'react';
import { revealSection } from '@/lib/gsap-utils';

export default function QuoteBand() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{
      position: 'relative', padding: '100px 32px',
      background: 'linear-gradient(135deg,#0d0d0d 0%,#111111 50%,#0d0d0d 100%)',
      overflow: 'hidden', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a',
    }}>
      {/* Giant decorative diamond */}
      <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)', pointerEvents:'none' }}>
        <svg viewBox="0 0 800 800" width="800" height="800" opacity="0.03">
          <polygon points="400,20 780,400 400,780 20,400" fill="none" stroke="#c9a84c" strokeWidth="1"/>
          <polygon points="400,100 700,400 400,700 100,400" fill="none" stroke="#c9a84c" strokeWidth="0.5"/>
        </svg>
      </div>

      <div data-reveal="fade" style={{ position:'relative', zIndex:1, maxWidth:780, margin:'0 auto', textAlign:'center' }}>
        {/* Gold diamond decorators */}
        <div style={{ display:'flex', alignItems:'center', gap:20, justifyContent:'center', marginBottom:36 }}>
          <div style={{ flex:1, height:1, background:'linear-gradient(90deg,transparent,rgba(201,168,76,0.4))' }}/>
          <span style={{ color:'#c9a84c', fontSize:14 }}>◆</span>
          <div style={{ flex:1, height:1, background:'linear-gradient(90deg,rgba(201,168,76,0.4),transparent)' }}/>
        </div>

        <div style={{
          fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:500,
          letterSpacing:'0.22em', textTransform:'uppercase', color:'#c9a84c', marginBottom:28,
        }}>— Nuestra filosofía —</div>

        <blockquote style={{
          fontFamily:'var(--font-playfair,Georgia,serif)',
          fontSize:'clamp(28px,4vw,52px)', fontWeight:700, fontStyle:'italic',
          lineHeight:1.2, color:'#f0e8d8', margin:'0 0 32px',
        }}>
          "Un hombre bien arreglado no necesita presentación."
        </blockquote>

        <p style={{
          fontFamily:'var(--font-inter,sans-serif)', fontSize:14, fontWeight:300,
          color:'#5a5040', lineHeight:1.8, marginBottom:40,
        }}>
          En Diamond creemos que el cuidado personal es la primera forma de respeto hacia uno mismo.<br/>
          No vendemos cortes. Ofrecemos confianza.
        </p>

        <div style={{ display:'flex', gap:20, justifyContent:'center', alignItems:'center' }}>
          <div style={{ height:1, width:40, background:'rgba(201,168,76,0.3)' }}/>
          <span style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:11, letterSpacing:'0.18em', color:'#c9a84c', textTransform:'uppercase' }}>Marco Reyes · Fundador</span>
          <div style={{ height:1, width:40, background:'rgba(201,168,76,0.3)' }}/>
        </div>
      </div>
    </section>
  );
}
