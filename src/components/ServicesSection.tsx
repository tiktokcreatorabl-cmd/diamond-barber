'use client';
import { useState, useEffect, useRef } from 'react';
import { SERVICES, Service, PageId } from '@/lib/data';
import { revealSection } from '@/lib/gsap-utils';

function ServiceCard({ s, onBook }: { s: Service; onBook: () => void }) {
  return (
    <div className="service-card" style={{
      background: '#111111', border: '1px solid #222222', borderRadius: 8,
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
      position: 'relative',
    }}>
      {s.featured && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 2,
          background: 'linear-gradient(90deg,#8b6914,#c9a84c,#e0c570)',
        }}/>
      )}
      <div style={{ padding: '28px 28px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <span style={{
            fontFamily: 'var(--font-playfair,Georgia,serif)',
            fontSize: 28, color: s.featured ? '#c9a84c' : 'rgba(201,168,76,0.5)',
          }}>{s.icon}</span>
          {s.tag && (
            <span style={{
              fontFamily: 'var(--font-inter,sans-serif)', fontSize: 10, fontWeight: 600,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              color: '#c9a84c', background: 'rgba(201,168,76,0.1)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 3, padding: '3px 10px',
            }}>{s.tag}</span>
          )}
        </div>
        <div style={{
          fontFamily: 'var(--font-playfair,Georgia,serif)',
          fontSize: 22, fontWeight: 700, color: '#f0e8d8', marginBottom: 10, lineHeight: 1.2,
        }}>{s.name}</div>
        <p style={{
          fontFamily: 'var(--font-inter,sans-serif)',
          fontSize: 13, fontWeight: 300, lineHeight: 1.7, color: '#6b6055', marginBottom: 24,
        }}>{s.desc}</p>
      </div>
      <div style={{
        marginTop: 'auto', padding: '20px 28px',
        borderTop: '1px solid #1a1a1a',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <span style={{
            fontFamily: 'var(--font-playfair,Georgia,serif)',
            fontSize: 30, fontWeight: 700, color: '#c9a84c', lineHeight: 1,
          }}>{s.price}€</span>
          <span style={{
            fontFamily: 'var(--font-inter,sans-serif)',
            fontSize: 11, fontWeight: 300, color: '#5a5040', marginLeft: 8,
          }}>{s.duration}</span>
        </div>
        <button onClick={onBook} className="btn-gold" style={{
          fontFamily: 'var(--font-inter,sans-serif)', fontSize: 11, fontWeight: 600,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          background: s.featured ? 'linear-gradient(135deg,#8b6914,#c9a84c)' : 'transparent',
          color: s.featured ? '#080808' : '#c9a84c',
          border: `1px solid ${s.featured ? 'transparent' : 'rgba(201,168,76,0.3)'}`,
          borderRadius: 4, padding: '9px 20px', cursor: 'pointer',
        }}>Reservar</button>
      </div>
    </div>
  );
}

export default function ServicesSection({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{ background: '#080808', padding: '100px 32px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div data-reveal style={{ marginBottom: 60, maxWidth: 560 }}>
          <div style={{
            fontFamily: 'var(--font-inter,sans-serif)', fontSize: 11, fontWeight: 500,
            letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 16,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ width: 28, height: 1, background: '#c9a84c' }}/>
            Nuestros servicios
          </div>
          <h2 style={{
            fontFamily: 'var(--font-playfair,Georgia,serif)',
            fontSize: 'clamp(38px,4.5vw,58px)', fontWeight: 800,
            lineHeight: 1.05, color: '#f0e8d8', margin: '0 0 20px',
          }}>
            Cada corte,<br />
            <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>una obra de arte.</em>
          </h2>
          <p style={{
            fontFamily: 'var(--font-inter,sans-serif)', fontSize: 15, fontWeight: 300,
            lineHeight: 1.75, color: '#6b6055',
          }}>
            Desde el clásico corte de tijera hasta el fade más trabajado. Todos nuestros servicios incluyen consejo personalizado y productos premium.
          </p>
        </div>

        <div className="services-grid" data-reveal-group style={{
          display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16,
        }}>
          {SERVICES.map(s => (
            <ServiceCard key={s.id} s={s} onBook={() => onNavigate('booking')} />
          ))}
        </div>
      </div>
    </section>
  );
}
