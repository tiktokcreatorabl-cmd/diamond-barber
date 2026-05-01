export type PageId = 'home' | 'services' | 'booking' | 'pricing' | 'faq';

export interface Service {
  id: string;
  name: string;
  desc: string;
  duration: string;
  price: number;
  tag?: string;
  featured?: boolean;
  icon: string;
}

export const SERVICES: Service[] = [
  {
    id: 'classic',
    name: 'Corte Clásico',
    desc: 'Corte de tijera con acabado impecable. Lavado, corte y peinado incluidos. La base de todo buen barbero.',
    duration: '45 min',
    price: 25,
    icon: '✂',
  },
  {
    id: 'fade',
    name: 'Fade / Degradado',
    desc: 'Degradado de precisión milimétrica. Desde el skin fade hasta el high fade — el más demandado de la casa.',
    duration: '50 min',
    price: 28,
    tag: '⭐ El más pedido',
    featured: true,
    icon: '◈',
  },
  {
    id: 'beard',
    name: 'Arreglo de Barba',
    desc: 'Perfilado, recorte y definición de barba. Toalla caliente incluida para abrir el poro y un acabado limpio.',
    duration: '30 min',
    price: 15,
    icon: '◆',
  },
  {
    id: 'shave',
    name: 'Afeitado Clásico',
    desc: 'Afeitado con navaja recta, toalla caliente y cold cream. La experiencia de la barbería de toda la vida.',
    duration: '40 min',
    price: 35,
    tag: '💎 Experiencia premium',
    icon: '◇',
  },
  {
    id: 'combo',
    name: 'Corte + Barba',
    desc: 'El pack completo. Corte a medida más arreglo de barba. Saldrás renovado de la cabeza a los hombros.',
    duration: '75 min',
    price: 38,
    tag: 'Mejor valor',
    icon: '✦',
  },
  {
    id: 'kids',
    name: 'Corte Infantil',
    desc: 'Para los más pequeños de la casa. Con paciencia, sin estrés y con el mismo nivel de acabado que los mayores.',
    duration: '30 min',
    price: 18,
    icon: '★',
  },
];

export interface Barber {
  name: string;
  role: string;
  exp: string;
  specialty: string;
  bio: string;
  initials: string;
}

export const BARBERS: Barber[] = [
  {
    name: 'Marco Reyes',
    role: 'Master Barber · Fundador',
    exp: '12 años',
    specialty: 'Cortes clásicos & afeitado navaja',
    bio: 'Formado en Milán y Barcelona. Marco lleva más de una década perfeccionando el arte del corte clásico. Su pasión por la precisión es lo que define Diamond.',
    initials: 'MR',
  },
  {
    name: 'Luis Moreno',
    role: 'Fade Specialist',
    exp: '7 años',
    specialty: 'Skin fade & diseños',
    bio: 'El artista del degradado. Luis tiene una capacidad única para leer la forma del cráneo y crear el fade perfecto para cada cliente.',
    initials: 'LM',
  },
  {
    name: 'Carlos Vidal',
    role: 'Beard Expert',
    exp: '9 años',
    specialty: 'Barba & afeitado clásico',
    bio: 'Carlos convierte el arreglo de barba en un ritual. Especialista en barbas complejas, diseños y el afeitado con navaja más suave que hayas sentido.',
    initials: 'CV',
  },
];

export interface TimeSlot {
  time: string;
  available: boolean;
}

export const TIME_SLOTS: Record<string, TimeSlot[]> = {
  'Lunes':     [{ time:'09:00', available:true },{ time:'10:00', available:true },{ time:'11:00', available:false },{ time:'12:00', available:true },{ time:'16:00', available:true },{ time:'17:00', available:false },{ time:'18:00', available:true },{ time:'19:00', available:true }],
  'Martes':    [{ time:'09:00', available:true },{ time:'10:00', available:false },{ time:'11:00', available:true },{ time:'12:00', available:true },{ time:'16:00', available:false },{ time:'17:00', available:true },{ time:'18:00', available:true },{ time:'19:00', available:false }],
  'Miércoles': [{ time:'09:00', available:false },{ time:'10:00', available:true },{ time:'11:00', available:true },{ time:'12:00', available:false },{ time:'16:00', available:true },{ time:'17:00', available:true },{ time:'18:00', available:false },{ time:'19:00', available:true }],
  'Jueves':    [{ time:'09:00', available:true },{ time:'10:00', available:true },{ time:'11:00', available:false },{ time:'12:00', available:true },{ time:'16:00', available:true },{ time:'17:00', available:true },{ time:'18:00', available:false },{ time:'19:00', available:true }],
  'Viernes':   [{ time:'09:00', available:true },{ time:'10:00', available:false },{ time:'11:00', available:true },{ time:'12:00', available:true },{ time:'16:00', available:false },{ time:'17:00', available:true },{ time:'18:00', available:true },{ time:'19:00', available:true }],
  'Sábado':    [{ time:'10:00', available:true },{ time:'11:00', available:true },{ time:'12:00', available:false },{ time:'13:00', available:true },{ time:'16:00', available:false },{ time:'17:00', available:true },{ time:'18:00', available:true }],
};

export const DAYS = Object.keys(TIME_SLOTS);

export const FAQ_ITEMS = [
  { q: '¿Necesito reservar con antelación?', a: 'Recomendamos reservar con al menos 24h de antelación, especialmente los fines de semana. Aunque también aceptamos walk-ins si hay disponibilidad.' },
  { q: '¿Cuánto dura una cita?', a: 'Depende del servicio: un corte clásico ronda los 45 min, un combo corte+barba unos 75 min. Puedes verlo en cada servicio al reservar.' },
  { q: '¿Con qué antelación puedo cancelar?', a: 'Necesitamos al menos 12 horas de aviso para cancelar sin coste. Cancelaciones con menos antelación pueden estar sujetas a una pequeña tarifa.' },
  { q: '¿Puedo escoger mi barbero?', a: 'Sí, al reservar puedes indicar con qué barbero quieres tu cita. Si no tienes preferencia, te asignamos el disponible más adecuado para tu servicio.' },
  { q: '¿Hacéis tratamientos capilares?', a: 'Sí, ofrecemos tratamientos con productos premium: hidratación, anti-caída y tratamientos para barba. Consulta disponibilidad al reservar.' },
  { q: '¿Cómo pago?', a: 'Aceptamos efectivo y tarjeta (Visa, Mastercard). El pago se realiza en el estudio al finalizar el servicio.' },
];
