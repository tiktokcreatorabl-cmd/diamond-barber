'use client';
import { useEffect, useRef } from 'react';
import { revealSection } from '@/lib/gsap-utils';

const FEATURES = [
  { icon: '◈', title: 'Precisión milimétrica', body: 'Cada línea, cada fade, cada transición ejecutada con herramientas profesionales y años de experiencia.' },
  { icon: '◆', title: 'Productos premium', body: 'Utilizamos marcas de la más alta gama. Tu cabello lo nota desde la primera visita.' },
  { icon: '✦', title: 'Ambiente exclusivo', body: 'Un espacio diseñado para el hombre moderno. Sin prisas, sin esperas. Solo tú y tu barbero.' },
  { icon: '◇', title: 'Maestría en el oficio', body: 'Cada barbero tiene un mínimo de 7 años de experiencia. Formación continua en las últimas tendencias.' },
  { icon: '★', title: 'Atención personalizada', body: 'Escuchamos lo que quieres y lo que necesitas. Tu imagen es única y la tratamos como tal.' },
  { icon: '✂', title: 'Reserva sin estrés', body: 'Sistema de citas online 24/7. Elige tu servicio, tu barbero y tu horario en segundos.' },
];

export default function WhyUsBand() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  return (
    <section ref={ref} style={{ background: '#0d0d0d', padding: '100px 32px', borderTop: '1px solid #1a1a1a' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div data-reveal style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{
            fontFamily: 'var(--font-inter,sans-serif)', fontSize: 11, fontWeight: 500,
            letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 16,
          }}>Por qué Diamond</div>
          <h2 style={{
            fontFamily: 'var(--font-playfair,Georgia,serif)',
            fontSize: 'clamp(36px,4vw,54px)', fontWeight: 800,
            lineHeight: 1.05, color: '#f0e8d8', margin: '0 0 20px',
          }}>
            No es solo un corte.<br />
            <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Es una experiencia.</em>
          </h2>
          <p style={{
            fontFamily: 'var(--font-inter,sans-serif)', fontSize: 15, fontWeight: 300,
            color: '#6b6055', lineHeight: 1.7, maxWidth: 500, margin: '0 auto',
          }}>
            Llevamos la tradición de la barbería clásica al nivel del lujo moderno. Cada detalle está pensado para que salgas mejor que como entraste.
          </p>
        </div>

        <div className="why-grid" data-reveal-group style={{
          display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1,
        }}>
          {FEATURES.map((f, i) => (
            <div key={i} style={{
              padding: '40px 36px',
              background: i % 2 === 0 ? '#111111' : '#0d0d0d',
              border: '1px solid #1a1a1a',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = '#161616'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = i % 2 === 0 ? '#111111' : '#0d0d0d'; }}
            >
              <div style={{
                fontFamily: 'var(--font-playfair,Georgia,serif)',
                fontSize: 26, color: '#c9a84c', marginBottom: 18, lineHeight: 1,
              }}>{f.icon}</div>
              <div style={{
                fontFamily: 'var(--font-playfair,Georgia,serif)',
                fontSize: 20, fontWeight: 700, color: '#f0e8d8', lineHeight: 1.2, marginBottom: 12,
              }}>{f.title}</div>
              <p style={{
                fontFamily: 'var(--font-inter,sans-serif)',
                fontSize: 13, fontWeight: 300, lineHeight: 1.7, color: '#5a5040',
              }}>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
