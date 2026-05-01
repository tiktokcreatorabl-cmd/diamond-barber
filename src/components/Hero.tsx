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
        gsap.set('.h-title',   { opacity: 0, y: 60, skewY: 3 });
        gsap.set('.h-sub',     { opacity: 0, y: 20 });
        gsap.set('.h-btns',    { opacity: 0, y: 20 });
        gsap.set('.h-stats',   { opacity: 0 });
        gsap.set('.h-diamond', { opacity: 0, scale: 0.6, rotation: -30 });
        gsap.set('.h-line',    { scaleX: 0 });

        const tl = gsap.timeline({ delay: 0.15 });
        tl
          .to('.h-diamond', { opacity: 0.12, scale: 1, rotation: 0, duration: 1.4, ease: 'power3.out' })
          .to('.h-line',    { scaleX: 1, duration: 0.6, ease: 'power2.out' }, '-=0.8')
          .to('.h-tag',     { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.5')
          .to('.h-title',   { opacity: 1, y: 0, skewY: 0, duration: 1.0, ease: 'power4.out', stagger: 0.1 }, '-=0.3')
          .to('.h-sub',     { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
          .to('.h-btns',    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.35')
          .to('.h-stats',   { opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, '-=0.2');
      }, ref.current!);
    };
    init();
    return () => { ctx?.revert(); };
  }, []);

  return (
    <section ref={ref} style={{
      position: 'relative', minHeight: '100vh',
      background: '#080808',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      overflow: 'hidden', padding: '120px 32px 80px',
    }}>
      {/* Huge rotating diamond BG */}
      <div className="h-diamond" style={{
        position: 'absolute', top: '50%', right: '-5%',
        transform: 'translateY(-50%)',
        pointerEvents: 'none', userSelect: 'none',
      }}>
        <svg viewBox="0 0 600 600" width="600" height="600">
          <polygon points="300,20 580,300 300,580 20,300" fill="none" stroke="#c9a84c" strokeWidth="1"/>
          <polygon points="300,80 520,300 300,520 80,300" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.5"/>
          <polygon points="300,140 460,300 300,460 140,300" fill="none" stroke="#c9a84c" strokeWidth="0.3" opacity="0.3"/>
        </svg>
      </div>

      {/* Noise grain overlay */}
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.04) 0%, transparent 60%)', zIndex:0 }}/>

      {/* Grid lines */}
      {[20,40,60,80].map(p => (
        <div key={p} style={{ position:'absolute', left:0, right:0, top:`${p}%`, height:1, background:'rgba(255,255,255,0.02)', zIndex:0 }}/>
      ))}

      <div style={{ position:'relative', zIndex:2, maxWidth:1100, margin:'0 auto', width:'100%' }}>
        {/* Gold top line */}
        <div className="h-line" style={{ width:64, height:1, background:'linear-gradient(90deg,#8b6914,#c9a84c)', marginBottom:32, transformOrigin:'left' }}/>

        {/* Tag */}
        <div className="h-tag" style={{
          fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:500,
          letterSpacing:'0.22em', textTransform:'uppercase', color:'#c9a84c', marginBottom:28,
          display:'flex', alignItems:'center', gap:12,
        }}>
          <span>◆</span> Barcelona · Barbería de Lujo · Desde 2015
        </div>

        {/* Headlines */}
        <div style={{ overflow:'hidden', marginBottom:8 }}>
          <h1 className="h-title" style={{
            fontFamily:'var(--font-playfair,Georgia,serif)',
            fontSize:'clamp(56px,7.5vw,110px)', fontWeight:900, lineHeight:0.95,
            letterSpacing:'-0.03em', color:'#f0e8d8',
          }}>Diamond</h1>
        </div>
        <div style={{ overflow:'hidden', marginBottom:8 }}>
          <h1 className="h-title" style={{
            fontFamily:'var(--font-playfair,Georgia,serif)',
            fontSize:'clamp(56px,7.5vw,110px)', fontWeight:900, lineHeight:0.95,
            letterSpacing:'-0.03em', fontStyle:'italic',
            background:'linear-gradient(135deg,#8b6914,#c9a84c,#e0c570,#c9a84c)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>Barber</h1>
        </div>
        <div style={{ overflow:'hidden', marginBottom:36 }}>
          <h1 className="h-title" style={{
            fontFamily:'var(--font-playfair,Georgia,serif)',
            fontSize:'clamp(56px,7.5vw,110px)', fontWeight:900, lineHeight:0.95,
            letterSpacing:'-0.03em', color:'#f0e8d8',
          }}>Shop.</h1>
        </div>

        {/* Sub */}
        <p className="h-sub" style={{
          fontFamily:'var(--font-inter,sans-serif)',
          fontSize:16, fontWeight:300, lineHeight:1.75,
          color:'#a09080', maxWidth:460, marginBottom:44,
        }}>
          Donde la precisión se convierte en arte. Cortes, fades y afeitados clásicos para el hombre que exige lo mejor.
        </p>

        {/* Buttons */}
        <div className="h-btns" style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
          <button onClick={() => onNavigate('booking')} className="btn-gold" style={{
            fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:600,
            letterSpacing:'0.1em', textTransform:'uppercase',
            background:'linear-gradient(135deg,#8b6914,#c9a84c)',
            color:'#080808', border:'none', borderRadius:4, padding:'16px 40px', cursor:'pointer',
          }}>Reservar cita</button>
          <button onClick={() => onNavigate('services')} className="btn-ghost" style={{
            fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:500,
            letterSpacing:'0.08em', textTransform:'uppercase',
            background:'transparent', color:'#f0e8d8',
            border:'1px solid rgba(240,232,216,0.2)', borderRadius:4, padding:'15px 40px', cursor:'pointer',
            transition:'all 0.2s',
          }}>Ver servicios</button>
        </div>

        {/* Stats */}
        <div style={{ display:'flex', gap:48, marginTop:72, flexWrap:'wrap' }}>
          {[
            { num:'10+', label:'años de experiencia' },
            { num:'3',   label:'master barbers' },
            { num:'5k+', label:'clientes satisfechos' },
            { num:'◆',   label:'barbería premium' },
          ].map((s, i) => (
            <div key={i} className="h-stats">
              <div style={{
                fontFamily:'var(--font-playfair,Georgia,serif)',
                fontSize: s.num==='◆' ? 22 : 36, fontWeight:700,
                color: s.num==='◆' ? '#c9a84c' : '#f0e8d8', lineHeight:1, marginBottom:4,
              }}>{s.num}</div>
              <div style={{
                fontFamily:'var(--font-inter,sans-serif)',
                fontSize:11, fontWeight:400, letterSpacing:'0.06em', color:'#5a5040',
                textTransform:'uppercase',
              }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position:'absolute', bottom:36, left:'50%', transform:'translateX(-50%)',
        display:'flex', flexDirection:'column', alignItems:'center', gap:10, zIndex:2,
      }}>
        <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:9, letterSpacing:'0.2em', color:'rgba(160,144,128,0.35)', textTransform:'uppercase' }}>Scroll</div>
        <div style={{ width:1, height:36, background:'linear-gradient(to bottom,rgba(201,168,76,0.4),transparent)' }}/>
      </div>
    </section>
  );
}
