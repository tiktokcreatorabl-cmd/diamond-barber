'use client';
import { useState } from 'react';
import { Service, Barber } from '@/lib/data';

interface Props {
  service?: Service;
  barber?: Barber;
  day: string;
  time: string;
  onClose: () => void;
}

export default function BookingModal({ service, barber, day, time, onClose }: Props) {
  const [step, setStep] = useState<'form'|'success'>('form');
  const [form, setForm] = useState({ name:'', phone:'', email:'' });
  const [errors, setErrors] = useState<Record<string,string>>({});

  const validate = () => {
    const e: Record<string,string> = {};
    if (!form.name.trim()) e.name = 'Nombre requerido';
    if (!form.phone.trim()) e.phone = 'Teléfono requerido';
    if (!form.email.includes('@')) e.email = 'Email válido requerido';
    return e;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStep('success');
  };

  return (
    <div style={{ position:'fixed', inset:0, zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center', padding:20 }}>
      <div onClick={onClose} style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.85)', backdropFilter:'blur(8px)' }}/>
      <div className="modal-enter" style={{
        position:'relative', zIndex:1, background:'#111111', borderRadius:8,
        width:'100%', maxWidth:460, overflow:'hidden',
        boxShadow:'0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(201,168,76,0.2)',
      }}>
        <div style={{ height:2, background:'linear-gradient(90deg,#8b6914,#c9a84c,#e0c570)' }}/>

        {step === 'form' ? (
          <div style={{ padding:'32px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24 }}>
              <div>
                <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'#c9a84c', marginBottom:6 }}>
                  {day} · {time}
                </div>
                <div style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:24, fontWeight:700, color:'#f0e8d8', lineHeight:1.1 }}>
                  {service?.name ?? 'Reservar cita'}
                </div>
                {barber && (
                  <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:300, color:'#5a5040', marginTop:4 }}>
                    con {barber.name}
                  </div>
                )}
              </div>
              <button onClick={onClose} style={{ background:'#1a1a1a', border:'none', borderRadius:'50%', width:32, height:32, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'#6b6055', fontSize:18, flexShrink:0 }}>×</button>
            </div>

            {service && (
              <div style={{ background:'#0d0d0d', border:'1px solid #1f1f1f', borderRadius:6, padding:'14px 16px', marginBottom:24, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:13, color:'#6b6055' }}>Total a pagar</span>
                <span style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:28, fontWeight:700, color:'#c9a84c' }}>{service.price}€</span>
              </div>
            )}

            <form onSubmit={submit}>
              <div style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:20 }}>
                {([
                  { key:'name', label:'Nombre completo', type:'text', ph:'Tu nombre' },
                  { key:'phone', label:'Teléfono', type:'tel', ph:'6XX XXX XXX' },
                  { key:'email', label:'Email', type:'email', ph:'tu@email.com' },
                ] as const).map(f => (
                  <div key={f.key}>
                    <label style={{ display:'block', fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', color:'#5a5040', marginBottom:6 }}>{f.label}</label>
                    <input type={f.type} placeholder={f.ph} value={form[f.key]}
                      onChange={e => { setForm({...form,[f.key]:e.target.value}); setErrors({...errors,[f.key]:''}); }}
                      style={{ width:'100%', padding:'11px 14px', fontFamily:'var(--font-inter,sans-serif)', fontSize:14, fontWeight:300, color:'#f0e8d8', background:'#0d0d0d', border:`1px solid ${errors[f.key]?'#c0392b':'#252525'}`, borderRadius:6, outline:'none' }}
                    />
                    {errors[f.key] && <div style={{ fontSize:11, color:'#c0392b', marginTop:3 }}>{errors[f.key]}</div>}
                  </div>
                ))}
              </div>
              <button type="submit" className="btn-gold" style={{
                width:'100%', padding:'14px', fontFamily:'var(--font-inter,sans-serif)',
                fontSize:12, fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase',
                background:'linear-gradient(135deg,#8b6914,#c9a84c)',
                color:'#080808', border:'none', borderRadius:6, cursor:'pointer',
              }}>Confirmar reserva</button>
              <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:11, fontWeight:300, color:'#3a3028', textAlign:'center', marginTop:12, lineHeight:1.5 }}>
                Cancelación gratuita con 12h de antelación
              </p>
            </form>
          </div>
        ) : (
          <div style={{ padding:'52px 32px', textAlign:'center' }}>
            <div style={{ width:64, height:64, borderRadius:'50%', background:'rgba(201,168,76,0.1)', border:'1px solid rgba(201,168,76,0.3)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 24px', color:'#c9a84c', fontSize:28 }}>◆</div>
            <div style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:28, fontWeight:700, color:'#f0e8d8', marginBottom:12 }}>¡Cita confirmada!</div>
            <p style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:14, fontWeight:300, color:'#6b6055', lineHeight:1.7, marginBottom:28 }}>
              Te hemos enviado la confirmación a <strong style={{ color:'#c9a84c' }}>{form.email}</strong>.<br/>
              Te esperamos el {day} a las {time}.
            </p>
            <button onClick={onClose} style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:12, fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', background:'linear-gradient(135deg,#8b6914,#c9a84c)', color:'#080808', border:'none', borderRadius:6, padding:'12px 32px', cursor:'pointer' }}>
              Perfecto, gracias
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
