import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Trophy, ChevronRight, Award } from 'lucide-react';
import { RESULTS_DATA, TESTIMONIALS_DATA } from '../data/results';
import { CONFIG } from '../data/config';
import { RevealOnScroll } from './RevealOnScroll';
import { usePrefersReducedMotion } from '../motion/useMotionHooks';
import { MagneticButton } from '../motion/MagneticButton';

export const ResultsCarousels: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();
  // Repeat 4 real transformation photos 3x (12 slides) so Swiper loop across 5.2 slides is seamless
  const resultsSlides = [...RESULTS_DATA, ...RESULTS_DATA, ...RESULTS_DATA];
  return (
    <section
      id="resultados"
      style={{
        paddingTop: '70px',
        paddingBottom: '90px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '700px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(96, 227, 20, 0.08) 0%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1, marginBottom: '36px' }}>
        <div style={{ textAlign: 'center' }}>
          <RevealOnScroll variant="fade">
            <div className="eyebrow-badge" style={{ marginBottom: '14px' }}>
              <Trophy size={14} />
              <span>Resultados Comprovados</span>
            </div>
          </RevealOnScroll>
          <RevealOnScroll variant="text" delay={80}>
            <h2
              style={{
                fontSize: 'clamp(26px, 4vw, 44px)',
                fontWeight: 800,
                color: '#ffffff',
                marginBottom: '12px',
                letterSpacing: '-0.5px'
              }}
            >
              Contra resultados não há argumentos!
            </h2>
          </RevealOnScroll>
          <RevealOnScroll variant="up" delay={150}>
            <p
              style={{
                fontSize: '16px',
                color: 'var(--text-secondary)',
                maxWidth: '620px',
                margin: '0 auto'
              }}
            >
              Alunos reais que transformaram o corpo, o metabolismo e a disciplina com a Consultoria Pedro Fit.
            </p>
          </RevealOnScroll>
        </div>
      </div>

      {/* CAROUSEL 1: Antes e Depois (LTR - Going Left) */}
      <RevealOnScroll variant="right" delay={120}>
        <div className="results-carousel-fade" style={{ width: '100%', marginBottom: '16px', position: 'relative' }}>
          <Swiper
            key={`c1-swiper-${prefersReduced ? 'static' : 'auto'}`}
            modules={[Autoplay]}
            spaceBetween={8}
            slidesPerView={2}
            loop={true}
            speed={4500}
            autoplay={
              prefersReduced
                ? false
                : {
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false
                  }
            }
            breakpoints={{
              480: {
                slidesPerView: 2.2,
                spaceBetween: 8
              },
              768: {
                slidesPerView: 3.2,
                spaceBetween: 8
              },
              1024: {
                slidesPerView: 5.2,
                spaceBetween: 8
              }
            }}
            className="swiper-continuous"
          >
            {resultsSlides.map((item, idx) => (
              <SwiperSlide key={`c1-${item.id}-${idx}`}>
                <div
                  style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: '#0c1814',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    cursor: 'pointer'
                  }}
                  className="carousel-card"
                >
                  <img
                    src={item.image}
                    alt={`${item.title} - ${item.tag}`}
                    style={{
                      width: '100%',
                      height: 'auto',
                      aspectRatio: '4/5',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </RevealOnScroll>

      {/* CAROUSEL 2: Depoimentos WhatsApp (RTL - Going Right, Opposite Direction) */}
      <RevealOnScroll variant="left" delay={180}>
        <div className="results-carousel-fade" style={{ width: '100%', marginBottom: '40px', position: 'relative' }} dir="rtl">
          <Swiper
            key={`c2-swiper-${prefersReduced ? 'static' : 'auto'}`}
            modules={[Autoplay]}
            spaceBetween={8}
            slidesPerView={1.8}
            loop={true}
            speed={4000}
            autoplay={
              prefersReduced
                ? false
                : {
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false
                  }
            }
            breakpoints={{
              480: {
                slidesPerView: 2,
                spaceBetween: 8
              },
              768: {
                slidesPerView: 3.2,
                spaceBetween: 8
              },
              1024: {
                slidesPerView: 5.2,
                spaceBetween: 8
              }
            }}
            className="swiper-continuous"
          >
            {TESTIMONIALS_DATA.concat(TESTIMONIALS_DATA).map((item, idx) => (
              <SwiperSlide key={`c2-${item.id}-${idx}`}>
                <div
                  dir="ltr"
                  style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: '#0c1814',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    cursor: 'pointer'
                  }}
                  className="carousel-card"
                >
                  <img
                    src={item.image}
                    alt={`Depoimento ${item.name}`}
                    style={{
                      width: '100%',
                      height: 'auto',
                      aspectRatio: '3.5/4.8',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </RevealOnScroll>

      {/* CTA Button below carousels */}
      <div className="container" style={{ textAlign: 'center' }}>
        <RevealOnScroll delay={200}>
          <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '10px', width: '100%' }}>
            <MagneticButton maxOffset={6}>
              <a
                href={CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta results-cta-btn"
                style={{
                  padding: '13px 30px',
                  fontSize: '14px'
                }}
              >
                <Award size={16} />
                <span>FALAR NO WHATSAPP</span>
                <ChevronRight size={16} strokeWidth={3} />
              </a>
            </MagneticButton>
            <span
              style={{
                fontSize: '12.5px',
                color: 'var(--text-muted)',
                letterSpacing: '0.2px',
                textAlign: 'center'
              }}
            >
              Tire suas dúvidas e garanta sua vaga diretamente com o Pedro no WhatsApp
            </span>
          </div>
        </RevealOnScroll>
      </div>

      <style>{`
        .carousel-card {
          transition:
            transform 340ms var(--ease-spring),
            border-color 280ms var(--ease-smooth),
            box-shadow 320ms var(--ease-smooth);
        }
        .carousel-card img {
          transition: transform 560ms var(--ease-out-expo);
          will-change: transform;
        }
        .carousel-card:hover {
          transform: translateY(-6px);
          border-color: rgba(96, 227, 20, 0.45) !important;
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55), 0 0 22px rgba(96, 227, 20, 0.14);
        }
        .carousel-card:hover img {
          transform: scale(1.055);
        }
        .carousel-card:active {
          transform: translateY(-1px) scale(0.985);
          transition-duration: 120ms;
        }
        @media (max-width: 600px) {
          .results-cta-btn {
            width: auto !important;
            max-width: 100% !important;
            padding: 10px 18px !important;
            font-size: 11.5px !important;
            white-space: nowrap !important;
            gap: 7px !important;
          }
        }
      `}</style>
    </section>
  );
};
