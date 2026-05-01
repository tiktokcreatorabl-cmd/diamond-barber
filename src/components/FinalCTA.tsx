'use client';
import { useEffect, useRef } from 'react';
import { revealSection } from '@/lib/gsap-utils';
import { PageId } from '@/lib/data';

export default function FinalCTA({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{
      position:'relative', background:'#080808', padding:'120px 32px',
      textAlign:'center', overflow:'hidden', borderTop:'1px solid #1a1a1a',
    }}>
      {/* Decorative diamonds */}
      <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
        <svg viewBox="0 0 1000 400" width="100%" height="400" preserveAspectRatio="xMidYMid slice" opacity="0.03">
          <polygon points="500,20 980,200 500,380 20,200" fill="none" stroke="#c9a84c" strokeWidth="1"/>
          <polygon points="500,60 900,200 500,340 100,200" fill="none" stroke="#c9a84c" strokeWidth="0.5"/>
        </svg>
      </div>

      <div data-reveal style={{ position:'relative', zIndex:1, maxWidth:640, margin:'0 auto' }}>
        <div style={{ display:'flex', alignItems:'center', gap:20, justifyContent:'center', marginBottom:36 }}>
          <div style={{ flex:1, height:1, background:'linear-gradient(90deg,transparent,rgba(201,168,76,0.3))' }}/>
          <span style={{ color:'#c9a84c', fontSize:16 }}>◆</span>
          <div style={{ flex:1, height:1, background:'linear-gradient(90deg,rgba(201,168,76,0.3),transparent)' }}/>
        </div>

        <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:500, letterSpacing:'0.22em', textTransform:'uppercase', color:'#c9a84c', marginBottom:24 }}>¿Listo para el cambio?</div>

        <h2 style={{
          fontFamily:'var(--font-playfair,Georgia,serif)',
          fontSize:'clamp(42px,5.5vw,72px)', fontWeight:900, fontStyle:'italic',
          lineHeight:1.0, color:'#f0e8d8', margin:'0 0 24px',
        }}>
          Tu mejor versión<br/>
          <span style={{
            background:'linear-gradient(135deg,#8b6914,#c9a84c,#e0c570)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>empieza aquí.</span>
        </h2>

        <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:15, fontWeight:300, color:'#5a5040', lineHeight:1.75, marginBottom:48 }}>
          Reserva tu cita online en menos de 60 segundos.<br/>Sin esperas. Sin llamadas. Solo tú y tu barbero.
        </p>

        <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap', marginBottom:48 }}>
          <button onClick={() => onNavigate('booking')} className="btn-gold" style={{
            fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase',
            background:'linear-gradient(135deg,#8b6914,#c9a84c)', color:'#080808',
            border:'none', borderRadius:4, padding:'18px 48px', cursor:'pointer',
          }}>Reservar ahora</button>
          <button onClick={() => onNavigate('services')} className="btn-ghost" style={{
            fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:500, letterSpacing:'0.08em', textTransform:'uppercase',
            background:'transparent', color:'#f0e8d8',
            border:'1px solid rgba(240,232,216,0.15)', borderRadius:4, padding:'17px 48px', cursor:'pointer',
            transition:'all 0.2s',
          }}>Ver servicios</button>
        </div>

        <div style={{ display:'flex', gap:36, justifyContent:'center', flexWrap:'wrap', borderTop:'1px solid #1a1a1a', paddingTop:36 }}>
          {[
            { icon:'📍', text:'Carrer de Mallorca 234, Barcelona' },
            { icon:'📞', text:'+34 93 123 45 67' },
            { icon:'🕐', text:'Lun–Vie 9:00–20:00 · Sáb 10:00–19:00' },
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
