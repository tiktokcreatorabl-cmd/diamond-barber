'use client';
import { useEffect, useRef } from 'react';
import { SERVICES, PageId } from '@/lib/data';
import { revealSection } from '@/lib/gsap-utils';

export default function PricingSection({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{ background: '#0d0d0d', padding: '100px 32px', borderTop: '1px solid #1a1a1a' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div data-reveal style={{ textAlign:'center', marginBottom:56 }}>
          <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:500, letterSpacing:'0.2em', textTransform:'uppercase', color:'#c9a84c', marginBottom:16 }}>Tarifas</div>
          <h2 style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:'clamp(36px,4vw,52px)', fontWeight:800, lineHeight:1.05, color:'#f0e8d8', margin:'0 0 16px' }}>
            Precios<br/><em style={{ fontStyle:'italic', color:'#c9a84c' }}>transparentes.</em>
          </h2>
          <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:14, fontWeight:300, color:'#5a5040', lineHeight:1.7 }}>
            Sin sorpresas. El precio que ves es el que pagas. Calidad premium sin letra pequeña.
          </p>
        </div>

        <div data-reveal-group style={{ display:'flex', flexDirection:'column', gap:0 }}>
          {SERVICES.map((s, i) => (
            <div key={s.id} style={{
              display:'flex', alignItems:'center', justifyContent:'space-between',
              padding:'24px 0',
              borderBottom: i < SERVICES.length-1 ? '1px solid #1a1a1a' : 'none',
              gap:20,
            }}>
              <div style={{ display:'flex', alignItems:'center', gap:20, flex:1 }}>
                <span style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:20, color:s.featured?'#c9a84c':'rgba(201,168,76,0.35)', flexShrink:0 }}>{s.icon}</span>
                <div>
                  <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:4 }}>
                    <span style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:18, fontWeight:700, color:'#f0e8d8' }}>{s.name}</span>
                    {s.tag && <span style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:9, fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', color:'#c9a84c', background:'rgba(201,168,76,0.1)', border:'1px solid rgba(201,168,76,0.2)', borderRadius:3, padding:'2px 8px' }}>{s.tag}</span>}
                  </div>
                  <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:300, color:'#3a3028' }}>{s.duration}</div>
                </div>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:20, flexShrink:0 }}>
                <div style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:26, fontWeight:700, color: s.featured?'#c9a84c':'#f0e8d8' }}>{s.price}€</div>
                <button onClick={() => onNavigate('booking')} style={{
                  fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600,
                  letterSpacing:'0.1em', textTransform:'uppercase',
                  background: s.featured ? 'linear-gradient(135deg,#8b6914,#c9a84c)' : 'transparent',
                  color: s.featured ? '#080808' : '#c9a84c',
                  border: `1px solid ${s.featured ? 'transparent' : 'rgba(201,168,76,0.25)'}`,
                  borderRadius:4, padding:'8px 18px', cursor:'pointer',
                  transition:'all 0.15s',
                }}>Reservar</button>
              </div>
            </div>
          ))}
        </div>

        <div data-reveal style={{ marginTop:48, padding:'28px 32px', background:'#111111', border:'1px solid rgba(201,168,76,0.15)', borderRadius:8 }}>
          <div style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
            <span style={{ color:'#c9a84c', fontSize:20, flexShrink:0 }}>◆</span>
            <div>
              <div style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:16, fontWeight:700, color:'#f0e8d8', marginBottom:8 }}>Bono de 5 visitas — 15% de descuento</div>
              <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300, color:'#5a5040', lineHeight:1.6 }}>
                Ven regularmente y ahorra. Compra un bono de 5 visitas y obtén un 15% de descuento en el precio total. Válido para cualquier servicio, sin caducidad.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
