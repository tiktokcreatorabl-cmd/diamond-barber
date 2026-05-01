'use client';
import { useEffect, useRef } from 'react';
import { revealSection } from '@/lib/gsap-utils';
import { PageId } from '@/lib/data';

export default function FinalCTA({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{
      position:'relative', background:'#080808', padding:'100px 32px',
      textAlign:'center', overflow:'hidden', borderTop:'1px solid #1a1a1a',
    }}>
      <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
        <svg viewBox="0 0 800 400" width="100%" height="400" preserveAspectRatio="xMidYMid slice" opacity="0.03">
          <polygon points="400,20 780,200 400,380 20,200" fill="none" stroke="#c9a84c" strokeWidth="1"/>
        </svg>
      </div>

      <div data-reveal style={{ position:'relative', zIndex:1, maxWidth:580, margin:'0 auto' }}>
        <div style={{ display:'flex', alignItems:'center', gap:20, justifyContent:'center', marginBottom:32 }}>
          <div style={{ flex:1, height:1, background:'linear-gradient(90deg,transparent,rgba(201,168,76,0.3))' }}/>
          <span style={{ color:'#c9a84c', fontSize:14 }}>◆</span>
          <div style={{ flex:1, height:1, background:'linear-gradient(90deg,rgba(201,168,76,0.3),transparent)' }}/>
        </div>

        <h2 style={{
          fontFamily:'var(--font-playfair,Georgia,serif)',
          fontSize:'clamp(36px,5vw,60px)', fontWeight:900, fontStyle:'italic',
          lineHeight:1.05, color:'#f0e8d8', margin:'0 0 20px',
        }}>
          ¿Cuándo es<br/>
          <span style={{ background:'linear-gradient(135deg,#8b6914,#c9a84c,#e0c570)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
            tu próxima cita?
          </span>
        </h2>

        <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:14, fontWeight:300, color:'#5a5040', lineHeight:1.75, marginBottom:40 }}>
          Reserva online o llámanos. También puedes pasarte sin cita — si hay hueco, te atendemos.
        </p>

        <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap', marginBottom:44 }}>
          <button onClick={() => onNavigate('booking')} className="btn-gold" style={{
            fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:600,
            letterSpacing:'0.1em', textTransform:'uppercase',
            background:'linear-gradient(135deg,#8b6914,#c9a84c)', color:'#080808',
            border:'none', borderRadius:4, padding:'16px 40px', cursor:'pointer',
          }}>Reservar online</button>
          <a href="tel:+34624517283" style={{
            fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:500,
            letterSpacing:'0.08em', textTransform:'uppercase',
            display:'inline-flex', alignItems:'center', gap:8,
            color:'#c9a84c', border:'1px solid rgba(201,168,76,0.25)',
            borderRadius:4, padding:'15px 40px', textDecoration:'none',
            transition:'all 0.2s',
          }}>◆ 624 51 72 83</a>
        </div>

        <div style={{ display:'flex', gap:32, justifyContent:'center', flexWrap:'wrap', borderTop:'1px solid #151515', paddingTop:32 }}>
          {[
            { icon:'📍', text:'Camí de la Creu, 33 · Sant Cugat del Vallès' },
            { icon:'🕐', text:'Lun–Sáb · 09:00 – 20:00 h' },
          ].map((c,i) => (
            <div key={i} style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:300, color:'#3a3028', display:'flex', alignItems:'center', gap:8 }}>
              <span>{c.icon}</span><span>{c.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
