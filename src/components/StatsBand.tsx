'use client';
import { useEffect, useRef } from 'react';
import { revealSection } from '@/lib/gsap-utils';

const STATS = [
  { num: '10+', label: 'Años de experiencia', sub: 'Desde 2015 en Barcelona' },
  { num: '3',   label: 'Master barbers',       sub: 'Formados en Europa' },
  { num: '5k+', label: 'Clientes atendidos',   sub: 'Y siguen llegando' },
  { num: '◆',   label: 'Barbería premium',      sub: 'Sin compromiso en calidad' },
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
            padding: '40px 28px', textAlign: 'center',
            borderRight: i < 3 ? '1px solid #1a1a1a' : 'none',
          }}>
            <div style={{
              fontFamily: 'var(--font-playfair,Georgia,serif)',
              fontSize: s.num === '◆' ? 28 : 48, fontWeight: 700, lineHeight: 1, marginBottom: 8,
              color: s.num === '◆' ? '#c9a84c' : '#f0e8d8',
            }}>{s.num}</div>
            <div style={{
              fontFamily: 'var(--font-inter,sans-serif)',
              fontSize: 12, fontWeight: 500, color: '#f0e8d8', letterSpacing: '0.04em', marginBottom: 4,
            }}>{s.label}</div>
            <div style={{
              fontFamily: 'var(--font-inter,sans-serif)',
              fontSize: 11, fontWeight: 300, color: '#5a5040',
            }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
