'use client';
import { useState, useEffect } from 'react';
import { PageId } from '@/lib/data';

const LINKS: { id: PageId; label: string }[] = [
  { id: 'home',     label: 'Inicio' },
  { id: 'services', label: 'Servicios' },
  { id: 'booking',  label: 'Reservar' },
  { id: 'pricing',  label: 'Precios' },
  { id: 'faq',      label: 'Info' },
];

export default function Nav({ current, onNavigate }: { current: PageId; onNavigate: (id: PageId) => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id: PageId) => { onNavigate(id); setOpen(false); };

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: scrolled ? 'rgba(8,8,8,0.98)' : 'rgba(8,8,8,0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: `1px solid ${scrolled ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.04)'}`,
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: 70, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>

        {/* Logo */}
        <button onClick={() => go('home')} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', cursor: 'pointer', padding: 0, flexShrink: 0 }}>
          <div style={{ position: 'relative', width: 38, height: 38 }}>
            <svg viewBox="0 0 38 38" width="38" height="38">
              <polygon points="19,2 36,10 36,28 19,36 2,28 2,10" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
              <polygon points="19,8 30,13.5 30,24.5 19,30 8,24.5 8,13.5" fill="rgba(201,168,76,0.08)" stroke="#c9a84c" strokeWidth="0.75"/>
              <text x="19" y="23" textAnchor="middle" fontFamily="Georgia,serif" fontSize="12" fontWeight="700" fill="#c9a84c">D</text>
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-inter,sans-serif)', fontSize: 14, fontWeight: 600, letterSpacing: '0.18em', color: '#f0e8d8', lineHeight: 1 }}>DIAMOND</div>
            <div style={{ fontFamily: 'var(--font-inter,sans-serif)', fontSize: 8, fontWeight: 400, letterSpacing: '0.22em', color: '#c9a84c', lineHeight: 1, marginTop: 3 }}>BARBERSHOP · SANT CUGAT</div>
          </div>
        </button>

        {/* Desktop links */}
        <div className="nav-links" style={{ display: 'flex', gap: 2, flex: 1, justifyContent: 'center' }}>
          {LINKS.map(l => (
            <button key={l.id} onClick={() => go(l.id)} style={{
              position: 'relative', fontFamily: 'var(--font-inter,sans-serif)',
              fontSize: 13, fontWeight: current === l.id ? 500 : 400,
              color: current === l.id ? '#c9a84c' : '#a09080',
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '6px 14px', borderRadius: 6,
              transition: 'color 0.2s, transform 0.18s cubic-bezier(0.34,1.56,0.64,1)',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#c9a84c'; (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.04)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = current === l.id ? '#c9a84c' : '#a09080'; (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
            >
              {l.label}
              {current === l.id && <div style={{ position:'absolute', bottom:-2, left:'50%', transform:'translateX(-50%)', width:16, height:1, background:'#c9a84c' }} />}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <button onClick={() => go('booking')} className="btn-gold" style={{
            fontFamily: 'var(--font-inter,sans-serif)', fontSize: 12, fontWeight: 600,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            background: 'linear-gradient(135deg,#8b6914,#c9a84c)',
            color: '#080808', border: 'none', borderRadius: 4, padding: '10px 24px',
          }}>Reservar cita</button>

          {/* Hamburger */}
          <button className="hamburger-btn" onClick={() => setOpen(!open)} style={{
            flexDirection: 'column', gap: 5,
            background: 'none', border: 'none', cursor: 'pointer', padding: 6,
          }}>
            {[0,1,2].map(i => (
              <span key={i} style={{
                display:'block', width:22, height:1.5,
                background:'#f0e8d8', borderRadius:2, transition:'all 0.2s',
                transform: open ? i===0?'rotate(45deg) translate(4px,5px)':i===2?'rotate(-45deg) translate(4px,-5px)':'none' : 'none',
                opacity: open&&i===1 ? 0 : 1,
              }}/>
            ))}
          </button>
        </div>
      </div>

      {open && (
        <div style={{ background:'#0d0d0d', borderTop:'1px solid #1f1f1f', padding:'16px 24px 28px' }}>
          {LINKS.map(l => (
            <button key={l.id} onClick={() => go(l.id)} style={{
              display:'block', width:'100%', textAlign:'left',
              fontFamily:'var(--font-inter,sans-serif)', fontSize:16, fontWeight:400,
              color: current===l.id ? '#c9a84c' : '#a09080',
              background:'none', border:'none', padding:'13px 0',
              borderBottom:'1px solid #1a1a1a', cursor:'pointer',
            }}>{l.label}</button>
          ))}
          <button onClick={() => go('booking')} style={{
            marginTop:16, fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:600,
            letterSpacing:'0.1em', textTransform:'uppercase',
            background:'linear-gradient(135deg,#8b6914,#c9a84c)',
            color:'#080808', border:'none', borderRadius:4, padding:'12px 28px', cursor:'pointer',
          }}>Reservar cita</button>
        </div>
      )}
    </nav>
  );
}

