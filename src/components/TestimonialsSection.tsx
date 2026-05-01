'use client';
import { useEffect, useRef } from 'react';
import { revealSection } from '@/lib/gsap-utils';

const REVIEWS = [
  { text: 'Llevo 3 años yendo a Diamond y jamás he salido decepcionado. Marco tiene un ojo para los detalles que no he visto en ningún otro sitio. El fade que me hace dura perfectamente hasta la próxima visita.', author: 'Alejandro M.', role: 'Cliente desde 2021', stars: 5 },
  { text: 'El afeitado clásico con navaja fue una experiencia increíble. Toalla caliente, crema de alta gama, navaja perfectamente afilada. Salí sintiéndome como nuevo. Volveré cada semana.', author: 'David R.', role: 'Cliente recurrente', stars: 5 },
  { text: 'Fui con mi hijo de 8 años y fue un 10/10. Luis tiene una paciencia infinita con los niños y el resultado fue impresionante. El sitio es top, el ambiente es premium. Recomendado al 100%.', author: 'Sergio P.', role: 'Cliente con familia', stars: 5 },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{ background: '#080808', padding: '100px 32px', borderTop: '1px solid #1a1a1a' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div data-reveal style={{ textAlign:'center', marginBottom:56 }}>
          <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:500, letterSpacing:'0.2em', textTransform:'uppercase', color:'#c9a84c', marginBottom:16 }}>Clientes</div>
          <h2 style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:'clamp(36px,4vw,52px)', fontWeight:800, lineHeight:1.05, color:'#f0e8d8' }}>
            Lo que dicen<br/><em style={{ fontStyle:'italic', color:'#c9a84c' }}>nuestros clientes.</em>
          </h2>
        </div>

        <div data-reveal-group style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:20 }}>
          {REVIEWS.map((r, i) => (
            <div key={i} className="review-card" style={{
              background:'#111111', border:'1px solid #1f1f1f', borderRadius:8, padding:'32px 28px',
              display:'flex', flexDirection:'column', gap:20,
            }}>
              {/* Stars */}
              <div style={{ display:'flex', gap:4 }}>
                {Array.from({length:r.stars}).map((_,j) => (
                  <span key={j} style={{ color:'#c9a84c', fontSize:12 }}>★</span>
                ))}
              </div>
              {/* Quote mark */}
              <div style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:64, fontWeight:700, color:'#c9a84c', lineHeight:0.6, height:24, opacity:0.35 }}>"</div>
              <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:14, fontWeight:300, lineHeight:1.8, color:'#6b6055', flex:1 }}>{r.text}</p>
              <div style={{ borderTop:'1px solid #1a1a1a', paddingTop:16 }}>
                <div style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:17, fontWeight:700, color:'#f0e8d8', marginBottom:3 }}>{r.author}</div>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:300, color:'#3a3028', letterSpacing:'0.06em' }}>{r.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
