'use client';
import { PageId } from '@/lib/data';

const NAV: { id: PageId; label: string }[] = [
  { id:'services', label:'Servicios' },
  { id:'booking',  label:'Reservar cita' },
  { id:'pricing',  label:'Precios' },
  { id:'faq',      label:'FAQ' },
];

export default function Footer({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  return (
    <footer style={{ background:'#050505', borderTop:'1px solid #111111', padding:'56px 32px 28px' }}>
      <div style={{ maxWidth:1100, margin:'0 auto' }}>
        <div className="footer-grid" style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr 1fr', gap:48, marginBottom:48 }}>

          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16 }}>
              <svg viewBox="0 0 38 38" width="32" height="32">
                <polygon points="19,2 36,10 36,28 19,36 2,28 2,10" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
                <text x="19" y="23" textAnchor="middle" fontFamily="Georgia,serif" fontSize="12" fontWeight="700" fill="#c9a84c">D</text>
              </svg>
              <div>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:600, letterSpacing:'0.18em', color:'#f0e8d8', lineHeight:1 }}>DIAMOND</div>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:8, fontWeight:400, letterSpacing:'0.2em', color:'#c9a84c', lineHeight:1, marginTop:3 }}>BARBERSHOP</div>
              </div>
            </div>
            <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300, lineHeight:1.7, color:'#2a2a2a', marginBottom:12 }}>
              Camí de la Creu, 33<br/>08172 Sant Cugat del Vallès, Barcelona
            </p>
            <a href="tel:+34624517283" style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300, color:'#c9a84c', textDecoration:'none' }}>
              624 51 72 83
            </a>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'#3a3028', marginBottom:16 }}>Barbería</div>
            {NAV.map(l => (
              <button key={l.id} onClick={() => onNavigate(l.id)} style={{
                display:'block', fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300,
                color:'#2a2a2a', background:'none', border:'none', textAlign:'left',
                padding:'6px 0', cursor:'pointer', transition:'color 0.15s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#c9a84c'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#2a2a2a'; }}
              >{l.label}</button>
            ))}
          </div>

          {/* Horario */}
          <div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'#3a3028', marginBottom:16 }}>Horario</div>
            {[
              { d:'Lunes – Viernes', h:'09:00 – 20:00' },
              { d:'Sábado', h:'09:00 – 20:00' },
              { d:'Domingo', h:'Cerrado' },
            ].map((h,i) => (
              <div key={i} style={{ marginBottom:10 }}>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:400, color:'#3a3028' }}>{h.d}</div>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:300, color:'#252525' }}>{h.h}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height:1, background:'#111111', marginBottom:20 }}/>
        <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:8, fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:300, color:'#1f1f1f', letterSpacing:'0.02em' }}>
          <span>© 2025 Barbershop DIAMOND · Sant Cugat del Vallès</span>
          <span>◆ 4.415 valoraciones en Google Maps</span>
        </div>
      </div>
    </footer>
  );
}
