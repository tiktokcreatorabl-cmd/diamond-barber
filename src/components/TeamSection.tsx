'use client';
import { useEffect, useRef } from 'react';
import { BARBERS } from '@/lib/data';
import { revealSection } from '@/lib/gsap-utils';

export default function TeamSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{ background: '#080808', padding: '100px 32px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div data-reveal style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{
            fontFamily: 'var(--font-inter,sans-serif)', fontSize: 11, fontWeight: 500,
            letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 16,
          }}>Nuestro equipo</div>
          <h2 style={{
            fontFamily: 'var(--font-playfair,Georgia,serif)',
            fontSize: 'clamp(36px,4vw,54px)', fontWeight: 800,
            lineHeight: 1.05, color: '#f0e8d8',
          }}>
            Los artistas<br />
            <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>detrás del espejo.</em>
          </h2>
        </div>

        <div className="team-grid" data-reveal-group style={{
          display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24,
        }}>
          {BARBERS.map((b, i) => (
            <div key={i} className="team-card" style={{
              background: '#111111', border: '1px solid #1f1f1f', borderRadius: 8, overflow: 'hidden',
            }}>
              {/* Avatar area */}
              <div style={{
                height: 220, background: `linear-gradient(145deg,#111111,#1a1a1a)`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                position: 'relative', borderBottom: '1px solid #1f1f1f',
              }}>
                {/* Decorative diamond */}
                <svg viewBox="0 0 200 200" width="200" height="200" style={{ position:'absolute', opacity:0.06 }}>
                  <polygon points="100,10 190,100 100,190 10,100" fill="none" stroke="#c9a84c" strokeWidth="1"/>
                  <polygon points="100,40 160,100 100,160 40,100" fill="none" stroke="#c9a84c" strokeWidth="0.5"/>
                </svg>
                {/* Initials circle */}
                <div style={{
                  width: 88, height: 88, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#1a1a1a,#222)',
                  border: '1.5px solid rgba(201,168,76,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-playfair,Georgia,serif)',
                  fontSize: 28, fontWeight: 700, color: '#c9a84c',
                  position: 'relative', zIndex: 1,
                }}>{b.initials}</div>
                <div style={{
                  position: 'absolute', bottom: 16,
                  fontFamily: 'var(--font-inter,sans-serif)',
                  fontSize: 10, fontWeight: 500, letterSpacing: '0.15em',
                  color: '#c9a84c', textTransform: 'uppercase',
                }}>◆ {b.exp} exp.</div>
              </div>
              {/* Info */}
              <div style={{ padding: '24px 24px 28px' }}>
                <div style={{
                  fontFamily: 'var(--font-playfair,Georgia,serif)',
                  fontSize: 22, fontWeight: 700, color: '#f0e8d8', marginBottom: 4,
                }}>{b.name}</div>
                <div style={{
                  fontFamily: 'var(--font-inter,sans-serif)',
                  fontSize: 11, fontWeight: 500, letterSpacing: '0.08em',
                  color: '#c9a84c', textTransform: 'uppercase', marginBottom: 14,
                }}>{b.role}</div>
                <p style={{
                  fontFamily: 'var(--font-inter,sans-serif)',
                  fontSize: 13, fontWeight: 300, lineHeight: 1.7, color: '#5a5040', marginBottom: 16,
                }}>{b.bio}</p>
                <div style={{
                  fontFamily: 'var(--font-inter,sans-serif)', fontSize: 11, fontWeight: 400,
                  color: '#6b6055', display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  <span style={{ color: '#c9a84c' }}>◆</span>
                  <em>{b.specialty}</em>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
