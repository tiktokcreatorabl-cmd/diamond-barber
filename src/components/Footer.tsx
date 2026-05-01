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
    <footer style={{ background:'#050505', borderTop:'1px solid #151515', padding:'64px 32px 32px' }}>
      <div style={{ maxWidth:1100, margin:'0 auto' }}>
        <div className="footer-grid" style={{ display:'grid', gridTemplateColumns:'1.6fr 1fr 1fr 1.2fr', gap:48, marginBottom:56 }}>

          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
              <svg viewBox="0 0 38 38" width="34" height="34">
                <polygon points="19,2 36,10 36,28 19,36 2,28 2,10" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
                <text x="19" y="23" textAnchor="middle" fontFamily="Georgia,serif" fontSize="12" fontWeight="700" fill="#c9a84c">D</text>
              </svg>
              <div>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:600, letterSpacing:'0.18em', color:'#f0e8d8', lineHeight:1 }}>DIAMOND</div>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:8, fontWeight:400, letterSpacing:'0.22em', color:'#c9a84c', lineHeight:1, marginTop:3 }}>BARBER SHOP</div>
              </div>
            </div>
            <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300, lineHeight:1.7, color:'#3a3028', marginBottom:20 }}>
              La barbería de referencia en Barcelona.<br/>Precisión, estilo y experiencia premium.
            </p>
            <a href="https://instagram.com/diamondbarberbcn" target="_blank" rel="noopener noreferrer" style={{ display:'inline-flex', alignItems:'center', gap:8, fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:400, color:'#c9a84c', textDecoration:'none' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/></svg>
              @diamondbarberbcn
            </a>
          </div>

          {/* Servicios */}
          <div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'#f0e8d8', marginBottom:16 }}>Estudio</div>
            {NAV.map(l => (
              <button key={l.id} onClick={() => onNavigate(l.id)} style={{
                display:'block', fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300,
                color:'#3a3028', background:'none', border:'none', textAlign:'left',
                padding:'6px 0', cursor:'pointer', transition:'color 0.15s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#c9a84c'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#3a3028'; }}
              >{l.label}</button>
            ))}
          </div>

          {/* Horario */}
          <div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'#f0e8d8', marginBottom:16 }}>Horario</div>
            {[
              { d:'Lunes – Viernes', h:'09:00 – 20:00' },
              { d:'Sábado', h:'10:00 – 19:00' },
              { d:'Domingo', h:'Cerrado' },
            ].map((h,i) => (
              <div key={i} style={{ marginBottom:10 }}>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:400, color:'#5a5040' }}>{h.d}</div>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:300, color:'#3a3028' }}>{h.h}</div>
              </div>
            ))}
          </div>

          {/* Contacto */}
          <div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'#f0e8d8', marginBottom:16 }}>Contacto</div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300, color:'#3a3028', lineHeight:1.6, marginBottom:8 }}>📍 Carrer de Mallorca 234<br/>08008 Barcelona</div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300, color:'#3a3028', marginBottom:8 }}>📞 +34 93 123 45 67</div>
            <a href="mailto:info@diamondbarber.es" style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:300, color:'#c9a84c', textDecoration:'none' }}>info@diamondbarber.es</a>
          </div>
        </div>

        <div style={{ height:1, background:'#111111', marginBottom:24 }}/>
        <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:8, fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:300, color:'#252525', letterSpacing:'0.02em' }}>
          <span>© 2025 Diamond Barber Shop SL. All rights reserved.</span>
          <span>◆ Barcelona · Barbería de Lujo</span>
        </div>
      </div>
    </footer>
  );
}
