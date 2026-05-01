'use client';
import { useState, useEffect } from 'react';
import { PageId } from '@/lib/data';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import StatsBand from '@/components/StatsBand';
import ServicesSection from '@/components/ServicesSection';
import WhyUsBand from '@/components/WhyUsBand';
import TeamSection from '@/components/TeamSection';
import QuoteBand from '@/components/QuoteBand';
import BookingSection from '@/components/BookingSection';
import PricingSection from '@/components/PricingSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

function PageHeader({ tag, title, italic }: { tag: string; title: string; italic?: string }) {
  return (
    <div style={{
      background: '#050505', padding: '90px 32px 70px',
      textAlign: 'center', position: 'relative', overflow: 'hidden',
      borderBottom: '1px solid #1a1a1a',
    }}>
      <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
        <svg viewBox="0 0 600 300" width="600" height="300" opacity="0.04">
          <polygon points="300,10 590,150 300,290 10,150" fill="none" stroke="#c9a84c" strokeWidth="1"/>
        </svg>
      </div>
      <div style={{ position:'relative', zIndex:1 }}>
        <div style={{ fontFamily:'var(--font-inter,sans-serif)', fontSize:10, fontWeight:600, letterSpacing:'0.22em', textTransform:'uppercase', color:'#c9a84c', marginBottom:16 }}>{tag}</div>
        <h1 style={{ fontFamily:'var(--font-playfair,Georgia,serif)', fontSize:'clamp(40px,5vw,64px)', fontWeight:900, lineHeight:1.05, color:'#f0e8d8', margin:0 }}>
          {title}{italic && <><br/><em style={{ fontStyle:'italic', color:'#c9a84c' }}>{italic}</em></>}
        </h1>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<PageId>('home');

  const navigate = (id: PageId) => {
    setPage(id);
    window.scrollTo({ top: 0 });
  };

  // Scroll progress bar
  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    const handleScroll = () => {
      const pct = document.body.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = `${pct > 0 ? (window.scrollY / pct) * 100 : 0}%`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Refresh ScrollTrigger on page change
  useEffect(() => {
    const refresh = async () => {
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      setTimeout(() => ScrollTrigger.refresh(), 80);
    };
    refresh();
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case 'home': return (
        <>
          <Hero onNavigate={navigate} />
          <StatsBand />
          <div className="gold-divider" />
          <ServicesSection onNavigate={navigate} />
          <QuoteBand />
          <WhyUsBand />
          <TeamSection />
          <TestimonialsSection />
          <div className="gold-divider" />
          <FinalCTA onNavigate={navigate} />
        </>
      );
      case 'services': return (
        <>
          <PageHeader tag="Diamond Barber Shop" title="Nuestros servicios" italic="premium." />
          <ServicesSection onNavigate={navigate} />
          <QuoteBand />
          <FinalCTA onNavigate={navigate} />
        </>
      );
      case 'booking': return (
        <>
          <PageHeader tag="Reserva online" title="Tu cita en" italic="60 segundos." />
          <BookingSection />
          <FinalCTA onNavigate={navigate} />
        </>
      );
      case 'pricing': return (
        <>
          <PageHeader tag="Tarifas" title="Precios" italic="transparentes." />
          <PricingSection onNavigate={navigate} />
          <FinalCTA onNavigate={navigate} />
        </>
      );
      case 'faq': return (
        <>
          <PageHeader tag="Información" title="Preguntas" italic="frecuentes." />
          <FAQSection />
          <FinalCTA onNavigate={navigate} />
        </>
      );
    }
  };

  return (
    <>
      <div id="scroll-progress" />
      <Nav current={page} onNavigate={navigate} />
      <main key={page}>{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </>
  );
}
