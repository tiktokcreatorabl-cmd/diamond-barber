'use client';
import { useEffect, useRef } from 'react';
import { PageId } from '@/lib/data';

export default function Hero({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    const init = async () => {
      const gsap = (await import('gsap')).default;
      ctx = gsap.context(() => {
        gsap.set('.h-tag',     { opacity: 0, y: -20 });
        gsap.set('.h-title',   { opacity: 0, y: 50 });
        gsap.set('.h-sub',     { opacity: 0, y: 20 });
        gsap.set('.h-btns',    { opacity: 0, y: 20 });
        gsap.set('.h-stats',   { opacity: 0, y: 10 });
        gsap.set('.h-diamond', { opacity: 0, scale: 0.7 });

        const tl = gsap.timeline({ delay: 0.15 });
        tl
          .to('.h-diamond', { opacity: 0.08, scale: 1, duration: 1.2, ease: 'power3.out' })
          .to('.h-tag',     { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.8')
          .to('.h-title',   { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1 }, '-=0.4')
          .to('.h-sub',     { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
          .to('.h-btns',    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.35')
          .to('.h-stats',   { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'power2.out' }, '-=0.2');
      }, ref.current!);
    };
    init();
    return () => { ctx?.revert(); };
  }, []);

  return (
    <section ref={ref} style={{
      position: 'relative', minHeight: '100vh', background: '#080808',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      overflow: 'hidden', padding: '120px 32px 80px',
    }}>
      {/* Diamond BG */}
      <div className="h-diamond" style={{ position:'absolute', top:'50%', right:'-8%', transform:'translateY(-50%)', pointerEvents:'none' }}>
        <svg viewBox="0 0 500 500" width="500" height="500">
          <polygon points="250,20 480,250 250,480 20,250" fill="none" stroke="#c9a84c" strokeWidth="1"/>
          <polygon points="250,80 420,250 250,420 80,250" fill="none" stroke="#c9a84c" strokeWidth="0.5"/>
          <polygon points="250,140 360,250 250,360 140,250" fill="none" stroke="#c9a84c" strokeWidth="0.3"/>
        </svg>
      </div>

      {/* Gradient glow */}
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.05) 0%, transparent 55%)', zIndex:0 }}/>

      <div style={{ position:'relative', zIndex:2, maxWidth:1100, margin:'0 auto', width:'100%' }}>
        {/* Gold line */}
        <div style={{ width:48, height:1, background:'linear-gradient(90deg,#8b6914,#c9a84c)', marginBottom:28 }}/>

        {/* Tag */}
        <div className="h-tag" style={{
          fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:500,
          letterSpacing:'0.2em', textTransform:'uppercase', color:'#c9a84c', marginBottom:24,
          display:'flex', alignItems:'center', gap:12,
        }}>
          <span>◆</span> Sant Cugat del Vallès · Barbería
        </div>

        {/* Title */}
        <h1 className="h-title" style={{
          fontFamily:'var(--font-playfair,Georgia,serif)',
          fontSize:'clamp(52px,7vw,100px)', fontWeight:900, lineHeight:0.95,
          letterSpacing:'-0.02em', color:'#f0e8d8', marginBottom:12,
        }}>Barbershop</h1>
        <h1 className="h-title" style={{
          fontFamily:'var(--font-playfair,Georgia,serif)',
          fontSize:'clamp(52px,7vw,100px)', fontWeight:900, lineHeight:0.95,
          letterSpacing:'-0.02em', fontStyle:'italic', marginBottom:40,
          background:'linear-gradient(135deg,#8b6914,#c9a84c,#e0c570)',
          WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
        }}>DIAMOND.</h1>

        {/* Sub */}
        <p className="h-sub" style={{
          fontFamily:'var(--font-inter,sans-serif)', fontSize:16, fontWeight:300,
          lineHeight:1.75, color:'#6b6055', maxWidth:420, marginBottom:40,
        }}>
          Cortes de precisión, fades y afeitados clásicos. Tu barbería de confianza en Sant Cugat.
        </p>

        {/* Buttons */}
        <div className="h-btns" style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
          <button onClick={() => onNavigate('booking')} className="btn-gold" style={{
            fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:600,
            letterSpacing:'0.1em', textTransform:'uppercase',
            background:'linear-gradient(135deg,#8b6914,#c9a84c)', color:'#080808',
            border:'none', borderRadius:4, padding:'15px 36px', cursor:'pointer',
          }}>Reservar cita</button>
          <button onClick={() => onNavigate('services')} className="btn-ghost" style={{
            fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:500,
            letterSpacing:'0.08em', textTransform:'uppercase',
            background:'transparent', color:'#a09080',
            border:'1px solid #252525', borderRadius:4, padding:'14px 36px', cursor:'pointer',
            transition:'all 0.2s',
          }}>Nuestros servicios</button>
        </div>

        {/* Stats */}
        <div style={{ display:'flex', gap:40, marginTop:64, flexWrap:'wrap', paddingTop:40, borderTop:'1px solid #151515' }}>
          {[
            { num:'4.415',  label:'valoraciones Google', icon:'★' },
            { num:'624 51 72 83', label:'llámanos', icon:'◆' },
            { num:'Camí de la Creu 33', label:'Sant Cugat del Vallès', icon:'◇' },
          ].map((s, i) => (
            <div key={i} className="h-stats" style={{ display:'flex', alignItems:'center', gap:12 }}>
              <span style={{ color:'#c9a84c', fontSize:14 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:16, fontWeight:700, color:'#f0e8d8', lineHeight:1 }}>{s.num}</div>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:300, color:'#3a3028', marginTop:3, letterSpacing:'0.04em' }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position:'absolute', bottom:32, left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:8, zIndex:2 }}>
        <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:9, letterSpacing:'0.2em', textTransform:'uppercase', color:'#252525' }}>Scroll</div>
        <div style={{ width:1, height:32, background:'linear-gradient(to bottom,rgba(201,168,76,0.3),transparent)' }}/>
      </div>
    </section>
  );
}
