'use client';
import { useState, useEffect, useRef } from 'react';
import { FAQ_ITEMS } from '@/lib/data';
import { revealSection } from '@/lib/gsap-utils';

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom:'1px solid #1a1a1a' }}>
      <button onClick={() => setOpen(!open)} style={{
        display:'flex', justifyContent:'space-between', alignItems:'center',
        width:'100%', padding:'20px 0',
        fontFamily:'var(--font-inter,sans-serif)', fontSize:14, fontWeight:400, color:'#a09080',
        background:'none', border:'none', cursor:'pointer', textAlign:'left', gap:20,
        transition:'color 0.15s',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#f0e8d8'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#a09080'; }}
      >
        <span>{q}</span>
        <span style={{
          fontSize:18, color:'#c9a84c', flexShrink:0,
          display:'inline-block', transition:'transform 0.2s',
          transform: open ? 'rotate(45deg)' : 'none', lineHeight:1,
        }}>+</span>
      </button>
      {open && (
        <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300, lineHeight:1.75, color:'#5a5040', paddingBottom:20 }}>
          {a}
        </div>
      )}
    </div>
  );
}

export default function FAQSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{ background:'#0d0d0d', padding:'100px 32px', borderTop:'1px solid #1a1a1a' }}>
      <div style={{ maxWidth:1100, margin:'0 auto' }}>
        <div data-reveal-group style={{ display:'grid', gridTemplateColumns:'1fr 1.6fr', gap:80, alignItems:'start' }}>
          {/* Left */}
          <div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:500, letterSpacing:'0.2em', textTransform:'uppercase', color:'#c9a84c', marginBottom:16 }}>FAQ</div>
            <h2 style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:38, fontWeight:800, color:'#f0e8d8', lineHeight:1.1, margin:'0 0 20px' }}>
              Preguntas<br/><em style={{ fontStyle:'italic', color:'#c9a84c' }}>frecuentes.</em>
            </h2>
            <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:14, fontWeight:300, lineHeight:1.7, color:'#5a5040', marginBottom:32 }}>
              ¿Tienes dudas? Aquí encontrarás lo que más nos preguntan. Si no está lo que buscas, llámanos.
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              <a href="tel:+34931234567" style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:400, color:'#c9a84c', textDecoration:'none', display:'flex', alignItems:'center', gap:8 }}>
                <span>◆</span> +34 93 123 45 67
              </a>
              <a href="mailto:info@diamondbarber.es" style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:400, color:'#c9a84c', textDecoration:'none', display:'flex', alignItems:'center', gap:8 }}>
                <span>◆</span> info@diamondbarber.es
              </a>
            </div>
          </div>
          {/* Right */}
          <div>
            {FAQ_ITEMS.map((item, i) => <FAQItem key={i} q={item.q} a={item.a} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
