'use client';
import { useState, useEffect, useRef } from 'react';
import { SERVICES, BARBERS, TIME_SLOTS, DAYS, Service, Barber } from '@/lib/data';
import { revealSection } from '@/lib/gsap-utils';
import BookingModal from './BookingModal';

type ModalState = { service: Service; barber: Barber; day: string; time: string } | null;

export default function BookingSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return revealSection(ref.current); }, []);

  const [activeDay, setActiveDay] = useState('Lunes');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>(null);

  const slots = TIME_SLOTS[activeDay] ?? [];

  const handleBook = () => {
    if (!selectedTime) return;
    setModal({
      service: selectedService ?? SERVICES[0],
      barber: selectedBarber ?? BARBERS[0],
      day: activeDay,
      time: selectedTime,
    });
  };

  return (
    <section ref={ref} style={{ background: '#080808', padding: '100px 32px', borderTop: '1px solid #1a1a1a' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div data-reveal style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:500, letterSpacing:'0.2em', textTransform:'uppercase', color:'#c9a84c', marginBottom:16 }}>Reserva online</div>
          <h2 style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:'clamp(36px,4vw,54px)', fontWeight:800, lineHeight:1.05, color:'#f0e8d8', margin:'0 0 16px' }}>
            Reserva tu cita<br/><em style={{ fontStyle:'italic', color:'#c9a84c' }}>en 60 segundos.</em>
          </h2>
          <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:14, fontWeight:300, color:'#5a5040', lineHeight:1.7 }}>
            Elige día, hora, servicio y barbero. Sin llamadas. Sin esperas.
          </p>
        </div>

        <div data-reveal style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, marginBottom:32 }}>
          {/* Service selector */}
          <div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'#5a5040', marginBottom:12 }}>1. Servicio</div>
            <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
              {SERVICES.map(s => (
                <button key={s.id} onClick={() => setSelectedService(s)} style={{
                  fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:400,
                  textAlign:'left', padding:'12px 16px', borderRadius:6, cursor:'pointer',
                  background: selectedService?.id===s.id ? 'rgba(201,168,76,0.12)' : '#111111',
                  border: `1px solid ${selectedService?.id===s.id ? 'rgba(201,168,76,0.4)' : '#1f1f1f'}`,
                  color: selectedService?.id===s.id ? '#c9a84c' : '#6b6055',
                  transition:'all 0.15s',
                  display:'flex', justifyContent:'space-between', alignItems:'center',
                }}>
                  <span>{s.name}</span>
                  <span style={{ color:selectedService?.id===s.id?'#c9a84c':'#3a3028', fontSize:13, fontWeight:600 }}>{s.price}€</span>
                </button>
              ))}
            </div>
          </div>

          {/* Barber selector */}
          <div>
            <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'#5a5040', marginBottom:12 }}>2. Barbero</div>
            <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
              {BARBERS.map(b => (
                <button key={b.name} onClick={() => setSelectedBarber(b)} style={{
                  fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:400,
                  textAlign:'left', padding:'12px 16px', borderRadius:6, cursor:'pointer',
                  background: selectedBarber?.name===b.name ? 'rgba(201,168,76,0.12)' : '#111111',
                  border: `1px solid ${selectedBarber?.name===b.name ? 'rgba(201,168,76,0.4)' : '#1f1f1f'}`,
                  color: selectedBarber?.name===b.name ? '#c9a84c' : '#6b6055',
                  transition:'all 0.15s',
                }}>
                  <div style={{ fontWeight:500, color:selectedBarber?.name===b.name?'#c9a84c':'#a09080' }}>{b.name}</div>
                  <div style={{ fontSize:11, marginTop:2, color:'#3a3028' }}>{b.specialty}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Day selector */}
        <div data-reveal style={{ marginBottom:24 }}>
          <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'#5a5040', marginBottom:12 }}>3. Día</div>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {DAYS.map(d => (
              <button key={d} onClick={() => { setActiveDay(d); setSelectedTime(null); }} style={{
                fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:500,
                padding:'9px 18px', borderRadius:6, border:'none', cursor:'pointer',
                background: activeDay===d ? 'linear-gradient(135deg,#8b6914,#c9a84c)' : '#111111',
                color: activeDay===d ? '#080808' : '#6b6055',
                transition:'all 0.15s',
              }}>{d}</button>
            ))}
          </div>
        </div>

        {/* Time slots */}
        <div data-reveal style={{ marginBottom:36 }}>
          <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'#5a5040', marginBottom:12 }}>4. Hora</div>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
            {slots.map(slot => (
              <button key={slot.time} onClick={() => slot.available && setSelectedTime(slot.time)} style={{
                fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:16, fontWeight:600,
                padding:'12px 20px', borderRadius:6, cursor:slot.available?'pointer':'not-allowed',
                background: !slot.available ? '#0d0d0d'
                  : selectedTime===slot.time ? 'linear-gradient(135deg,#8b6914,#c9a84c)' : '#111111',
                border: `1px solid ${!slot.available?'#1a1a1a':selectedTime===slot.time?'transparent':'#252525'}`,
                color: !slot.available ? '#2a2a2a' : selectedTime===slot.time ? '#080808' : '#a09080',
                transition:'all 0.15s',
                textDecoration: !slot.available ? 'line-through' : 'none',
                opacity: !slot.available ? 0.4 : 1,
              }}>{slot.time}</button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div data-reveal style={{ textAlign:'center' }}>
          <button onClick={handleBook} disabled={!selectedTime} className="btn-gold" style={{
            fontFamily:'var(--font-inter,sans-serif)', fontSize:13, fontWeight:600,
            letterSpacing:'0.12em', textTransform:'uppercase',
            background: selectedTime ? 'linear-gradient(135deg,#8b6914,#c9a84c)' : '#1a1a1a',
            color: selectedTime ? '#080808' : '#3a3028',
            border:'none', borderRadius:6, padding:'18px 56px', cursor:selectedTime?'pointer':'not-allowed',
            transition:'all 0.2s',
          }}>
            {selectedTime ? `Confirmar: ${activeDay} · ${selectedTime}` : 'Selecciona una hora'}
          </button>
          <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:300, color:'#2a2a2a', marginTop:12 }}>
            Cancelación gratuita · Sin pago previo · Confirmación inmediata
          </p>
        </div>
      </div>

      {modal && (
        <BookingModal
          service={modal.service}
          barber={modal.barber}
          day={modal.day}
          time={modal.time}
          onClose={() => setModal(null)}
        />
      )}
    </section>
  );
}
