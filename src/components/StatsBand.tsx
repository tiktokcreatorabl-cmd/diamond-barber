'use client';
import { useEffect, useRef } from 'react';
import { revealSection } from '@/lib/gsap-utils';

const STATS = [
  { num: '4.415', label: 'valoraciones', sub: '★★★★★ en Google Maps' },
  { num: '◆',    label: 'barbería premium', sub: 'Sant Cugat del Vallès' },
  { num: '624',   label: '51 72 83', sub: 'Llámanos o pasa sin cita' },
  { num: 'Lun–Sáb', label: 'abrimos', sub: '09:00 – 20:00 h' },
];

export default function StatsBand() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}>
      <div className="stats-grid" data-reveal-group style={{
        maxWidth: 1100, margin: '0 auto', padding: '0 32px',
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
      }}>
        {STATS.map((s, i) => (
          <div key={i} style={{
            padding: '36px 24px', textAlign: 'center',
            borderRight: i < 3 ? '1px solid #1a1a1a' : 'none',
          }}>
            <div style={{
              fontFamily: 'var(--font-playfair,Georgia,serif)',
              fontSize: s.num === '◆' ? 26 : s.num === 'Lun–Sáb' ? 22 : 40,
              fontWeight: 700, lineHeight: 1, marginBottom: 8,
              color: s.num === '◆' ? '#c9a84c' : '#f0e8d8',
            }}>{s.num}</div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:500, color:'#a09080', marginBottom:3 }}>{s.label}</div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:300, color:'#3a3028' }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
