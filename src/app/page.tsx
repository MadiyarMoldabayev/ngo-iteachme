'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/* ───────── Animated Counter Hook ───────── */
function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const t0 = performance.now();
    const tick = (now: number) => {
      const elapsed = now - t0;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return count;
}

/* ───────── Scroll-reveal Hook ───────── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.unobserve(el); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

/* ───────── DATA ───────── */
const programs = [
  {
    title: 'OrleTECH',
    desc: 'Инклюзивное IT-образование для молодёжи с инвалидностью: обучение современным цифровым профессиям и содействие трудоустройству.',
    emoji: '💻',
  },
  {
    title: 'EcoBusinessLab',
    desc: 'Программа экологического предпринимательства, автор — Бегалиева Захира. Обучение устойчивому бизнесу и экологическим практикам.',
    emoji: '🌱',
  },
  {
    title: 'Партнёрство с Chevron',
    desc: 'Совместные образовательные проекты и профессиональные курсы, направленные на подготовку востребованных специалистов.',
    emoji: '🤝',
  },
];

const stats = [
  { num: 1500, suffix: '+', label: 'Студентов прошли курсы', pct: 85 },
  { num: 45, suffix: '', label: 'Профессиональных курсов', pct: 70 },
  { num: 47, suffix: '', label: 'Хакатонов проведено', pct: 65 },
  { num: 8000, suffix: '+', label: 'Заявок на обучение', pct: 90 },
];

const testimonials = [
  {
    text: '«Благодаря программе OrleTECH я освоила IT-профессию и нашла работу. ITeachMe дал мне шанс, когда другие двери были закрыты.»',
    name: 'Выпускница OrleTECH',
    city: 'Алматы',
  },
  {
    text: '«90% выпускников ITeachMe трудоустроены — и я в их числе. Курсы фонда изменили мою жизнь и дали уверенность в будущем.»',
    name: 'Выпускник курсов',
    city: 'Алматы',
  },
  {
    text: '«ITeachMe создаёт равные возможности для всех. Благодаря фонду я прошёл обучение и теперь строю карьеру в цифровой сфере.»',
    name: 'Участник программы',
    city: 'Алматы',
  },
];

const missionItems = [
  { icon: '📚', label: '45 профессиональных курсов' },
  { icon: '♿', label: 'Инклюзивное образование' },
  { icon: '🌱', label: '40+ реализованных проектов' },
  { icon: '🎯', label: '90% трудоустройство' },
];

/* ───────── MAIN COMPONENT ───────── */
export default function ITeachMe() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [flipped, setFlipped] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  const [impactVisible, setImpactVisible] = useState(false);
  const impactRef = useRef<HTMLDivElement>(null);

  /* Auto-rotate testimonials */
  useEffect(() => {
    const timer = setInterval(() => setSlide((s) => (s + 1) % testimonials.length), 4500);
    return () => clearInterval(timer);
  }, []);

  /* Impact section observer */
  useEffect(() => {
    const el = impactRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setImpactVisible(true); io.unobserve(el); } },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-amber-50 overflow-x-hidden relative">
      {/* ── Inline keyframes ── */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(-3deg); }
        }
        @keyframes bounce-emoji {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-14px) scale(1.15); }
        }
        @keyframes wave1 {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes wave2 {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes progressFill {
          from { width: 0%; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(251,191,36,0.4); }
          50% { box-shadow: 0 0 20px 10px rgba(251,191,36,0.15); }
        }
        .gradient-text {
          background: linear-gradient(270deg, #f59e0b, #ef4444, #f59e0b, #eab308);
          background-size: 300% 300%;
          animation: gradientShift 5s ease infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .reveal {
          opacity: 0;
          transform: translateY(40px);
        }
        .reveal.visible {
          animation: slideUp 0.7s ease forwards;
        }
        .card-flip {
          perspective: 800px;
        }
        .card-inner {
          position: relative;
          width: 100%;
          height: 280px;
          transition: transform 0.6s cubic-bezier(.4,0,.2,1);
          transform-style: preserve-3d;
        }
        .card-inner.flipped {
          transform: rotateY(180deg);
        }
        .card-front, .card-back {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          border-radius: 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }
        .card-back {
          transform: rotateY(180deg);
        }
        .parallax-shape {
          position: absolute;
          pointer-events: none;
          opacity: 0.12;
        }
      `}</style>

      {/* ══════════════ NAV ══════════════ */}
      <nav className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-2xl font-extrabold tracking-tight text-amber-600">
            ITeachMe
          </span>

          {/* Desktop links */}
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
            {['Миссия', 'Программы', 'Результаты', 'Контакты'].map((t) => (
              <a
                key={t}
                href={`#${t === 'Миссия' ? 'mission' : t === 'Программы' ? 'programs' : t === 'Результаты' ? 'impact' : 'contact'}`}
                className="hover:text-amber-600 transition-colors duration-200"
              >
                {t}
              </a>
            ))}
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 w-8 h-8 items-center justify-center"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Меню"
          >
            <span
              className="block w-6 h-0.5 bg-amber-600 transition-all duration-300"
              style={menuOpen ? { transform: 'rotate(45deg) translateY(4px)' } : {}}
            />
            <span
              className="block w-6 h-0.5 bg-amber-600 transition-all duration-300"
              style={menuOpen ? { opacity: 0 } : {}}
            />
            <span
              className="block w-6 h-0.5 bg-amber-600 transition-all duration-300"
              style={menuOpen ? { transform: 'rotate(-45deg) translateY(-4px)' } : {}}
            />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className="md:hidden overflow-hidden transition-all duration-400"
          style={{ maxHeight: menuOpen ? '260px' : '0px' }}
        >
          <div className="px-6 pb-4 flex flex-col gap-3 text-sm font-medium text-gray-600">
            {[
              { label: 'Миссия', href: '#mission' },
              { label: 'Программы', href: '#programs' },
              { label: 'Результаты', href: '#impact' },
              { label: 'Контакты', href: '#contact' },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="py-2 border-b border-amber-100 hover:text-amber-600 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ══════════════ HERO ══════════════ */}
      <section className="relative bg-gradient-to-br from-amber-400 via-orange-500 to-yellow-500 text-white overflow-hidden">
        {/* Parallax floating shapes */}
        <div className="parallax-shape" style={{ top: '10%', left: '5%', animation: 'float 6s ease-in-out infinite' }}>
          <svg width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="40" fill="white" /></svg>
        </div>
        <div className="parallax-shape" style={{ top: '60%', right: '8%', animation: 'floatSlow 8s ease-in-out infinite' }}>
          <svg width="60" height="60" viewBox="0 0 60 60"><polygon points="30,0 60,60 0,60" fill="white" /></svg>
        </div>
        <div className="parallax-shape" style={{ top: '25%', right: '20%', animation: 'float 7s ease-in-out infinite 1s' }}>
          <svg width="40" height="40" viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="white" /></svg>
        </div>
        <div className="parallax-shape" style={{ bottom: '20%', left: '15%', animation: 'floatSlow 9s ease-in-out infinite 0.5s' }}>
          <svg width="50" height="50" viewBox="0 0 50 50"><circle cx="25" cy="25" r="25" fill="white" /></svg>
        </div>
        <div className="parallax-shape" style={{ top: '45%', left: '45%', animation: 'spin-slow 20s linear infinite' }}>
          <svg width="70" height="70" viewBox="0 0 70 70"><polygon points="35,0 70,70 0,70" fill="white" /></svg>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-24 md:py-36 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-sm font-semibold mb-6 backdrop-blur-sm">
              Общественный Фонд · Алматы · с 2020 года
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="gradient-text" style={{
                background: 'linear-gradient(270deg, #fff, #fde68a, #fff, #fbbf24)',
                backgroundSize: '300% 300%',
                animation: 'gradientShift 5s ease infinite',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Обучаем. Вдохновляем. Раскрываем потенциал.
              </span>
            </h1>
            <p className="text-lg text-amber-100 mb-10 leading-relaxed">
              ОФ «ITeachMe» центр развития компетенций — создаёт равные возможности и раскрывает потенциал
              каждого, объединяя людей, обучая современным профессиям, вдохновляя стать лучшей версией себя.
            </p>
            <a
              href="#programs"
              className="inline-block px-10 py-4 bg-white text-amber-600 rounded-full font-bold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
              style={{ animation: 'pulse-glow 2.5s ease-in-out infinite' }}
            >
              Наши программы
            </a>
          </div>
        </div>

        {/* Layered animated waves */}
        <div className="relative h-24 -mb-1">
          <svg
            className="absolute bottom-0 w-[200%] h-20"
            style={{ animation: 'wave1 12s linear infinite' }}
            viewBox="0 0 2880 80"
            preserveAspectRatio="none"
          >
            <path fill="rgba(255,251,235,0.4)" d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 C1680,80 1920,0 2160,40 C2400,80 2640,0 2880,40 L2880,80 L0,80 Z" />
          </svg>
          <svg
            className="absolute bottom-0 w-[200%] h-16"
            style={{ animation: 'wave2 8s linear infinite' }}
            viewBox="0 0 2880 60"
            preserveAspectRatio="none"
          >
            <path fill="rgba(255,251,235,0.6)" d="M0,30 C360,60 720,0 1080,30 C1440,60 1800,0 2160,30 C2520,60 2700,30 2880,30 L2880,60 L0,60 Z" />
          </svg>
          <svg
            className="absolute bottom-0 w-full h-14"
            viewBox="0 0 1440 50"
            preserveAspectRatio="none"
          >
            <path fill="#fffbeb" d="M0,25 C360,50 720,0 1080,25 C1260,37 1380,30 1440,25 L1440,50 L0,50 Z" />
          </svg>
        </div>
      </section>

      {/* ══════════════ MISSION ══════════════ */}
      <MissionSection />

      {/* ══════════════ Wave divider ══════════════ */}
      <div className="relative h-16 bg-amber-50">
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path fill="#ffffff" d="M0,30 C480,60 960,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>

      {/* ══════════════ PROGRAMS (flip cards) ══════════════ */}
      <ProgramsSection flipped={flipped} setFlipped={setFlipped} />

      {/* Wave divider */}
      <div className="relative h-16 bg-white">
        <svg className="absolute bottom-0 w-[200%]" style={{ animation: 'wave1 14s linear infinite' }} viewBox="0 0 2880 60" preserveAspectRatio="none">
          <path fill="rgba(255,251,235,0.5)" d="M0,30 C360,60 720,0 1080,30 C1440,60 1800,0 2160,30 C2520,60 2700,30 2880,30 L2880,60 L0,60 Z" />
        </svg>
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path fill="#fffbeb" d="M0,20 C360,50 960,0 1440,35 L1440,60 L0,60 Z" />
        </svg>
      </div>

      {/* ══════════════ IMPACT ══════════════ */}
      <section id="impact" className="bg-amber-50 py-20 relative overflow-hidden">
        {/* Floating shape decorations */}
        <div className="parallax-shape" style={{ top: '10%', right: '5%', animation: 'floatSlow 7s ease-in-out infinite' }}>
          <svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#f59e0b" /></svg>
        </div>
        <div className="parallax-shape" style={{ bottom: '15%', left: '3%', animation: 'float 9s ease-in-out infinite' }}>
          <svg width="40" height="40" viewBox="0 0 40 40"><polygon points="20,0 40,40 0,40" fill="#f59e0b" /></svg>
        </div>

        <div ref={impactRef} className="max-w-6xl mx-auto px-6">
          <ImpactHeading />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <StatCard key={s.label} stat={s} started={impactVisible} delay={i * 150} />
            ))}
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div className="relative h-16 bg-amber-50">
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path fill="#f59e0b" d="M0,30 C480,0 960,60 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>

      {/* ══════════════ TESTIMONIALS ══════════════ */}
      <section className="bg-gradient-to-br from-amber-500 to-orange-500 text-white py-20 relative overflow-hidden">
        <div className="parallax-shape" style={{ top: '15%', left: '8%', animation: 'float 6s ease-in-out infinite' }}>
          <svg width="50" height="50" viewBox="0 0 50 50"><circle cx="25" cy="25" r="25" fill="white" /></svg>
        </div>

        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12">Истории наших выпускников</h2>

          <div className="relative min-h-[220px]">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-700"
                style={{
                  opacity: slide === i ? 1 : 0,
                  transform: slide === i ? 'translateX(0) scale(1)' : 'translateX(60px) scale(0.95)',
                  pointerEvents: slide === i ? 'auto' : 'none',
                }}
              >
                <p className="text-xl md:text-2xl italic leading-relaxed mb-6">{t.text}</p>
                <div className="font-semibold text-lg">{t.name}</div>
                <div className="text-amber-200 text-sm">{t.city}</div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className="w-3 h-3 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: slide === i ? '#fff' : 'rgba(255,255,255,0.35)',
                  transform: slide === i ? 'scale(1.3)' : 'scale(1)',
                }}
                aria-label={`Отзыв ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div className="relative h-16 bg-gradient-to-r from-amber-500 to-orange-500">
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path fill="#fffbeb" d="M0,20 C360,55 960,0 1440,35 L1440,60 L0,60 Z" />
        </svg>
      </div>

      {/* ══════════════ CONTACT ══════════════ */}
      <ContactSection />

      {/* ══════════════ FOOTER ══════════════ */}
      <footer className="bg-white border-t border-amber-200">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-gray-500">
          <span>&copy; 2026 ОФ «ITeachMe» центр развития компетенций</span>
          <span>Алматы, Казахстан · БИН: 200340016068</span>
        </div>
      </footer>
    </div>
  );
}

/* ───────── Sub-components ───────── */

function MissionSection() {
  const { ref, visible } = useReveal();
  return (
    <section id="mission" className="max-w-6xl mx-auto px-6 py-20">
      <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
              <span className="gradient-text">Наша миссия</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4 text-lg">
              ОФ «ITeachMe» центр развития компетенций основан 13 марта 2020 года в Алматы. Наша миссия —
              создавать равные возможности для молодёжи с инвалидностью, малообеспеченных семей, сирот и
              предпринимателей, обучая их современным профессиям.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Наша цель — охватить 90% людей с инвалидностью трудоспособного возраста в Казахстане за 10 лет.
              Директор фонда — Бегалиева Захира Онгарбаевна. БИН: 200340016068.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {missionItems.map((item, i) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-7 shadow-md hover:shadow-lg transition-shadow duration-300 text-center group"
              >
                <div
                  className="text-4xl mb-3"
                  style={{ animation: `bounce-emoji 2s ease-in-out ${i * 0.3}s infinite` }}
                >
                  {item.icon}
                </div>
                <div className="text-sm font-semibold text-gray-700 group-hover:text-amber-600 transition-colors">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProgramsSection({
  flipped,
  setFlipped,
}: {
  flipped: number | null;
  setFlipped: (v: number | null) => void;
}) {
  const { ref, visible } = useReveal();
  return (
    <section id="programs" className="bg-white py-20">
      <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${visible ? 'visible' : ''}`}>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-12 text-center">
          <span className="gradient-text">Наши проекты</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((p, i) => {
            const colors = ['from-amber-400 to-yellow-400', 'from-orange-400 to-amber-400', 'from-yellow-400 to-orange-400'];
            return (
              <div
                key={p.title}
                className="card-flip cursor-pointer"
                onClick={() => setFlipped(flipped === i ? null : i)}
                onKeyDown={(e) => e.key === 'Enter' && setFlipped(flipped === i ? null : i)}
                tabIndex={0}
                role="button"
                aria-label={`Показать описание: ${p.title}`}
              >
                <div className={`card-inner ${flipped === i ? 'flipped' : ''}`}>
                  {/* Front */}
                  <div className={`card-front bg-gradient-to-br ${colors[i]} text-white shadow-lg`}>
                    <div className="text-5xl mb-4">{p.emoji}</div>
                    <h3 className="text-xl font-bold">{p.title}</h3>
                    <p className="text-white/70 text-sm mt-3">Нажмите, чтобы узнать больше</p>
                  </div>
                  {/* Back */}
                  <div className="card-back bg-white shadow-lg border-2 border-amber-200">
                    <h3 className="text-lg font-bold text-amber-600 mb-3">{p.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
                    <p className="text-amber-400 text-xs mt-4">Нажмите, чтобы вернуться</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ImpactHeading() {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-12 text-center">
        <span className="gradient-text">Наши результаты</span>
      </h2>
    </div>
  );
}

function StatCard({ stat, started, delay }: { stat: typeof stats[0]; started: boolean; delay: number }) {
  const count = useCountUp(stat.num, 2000, started);
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`} style={{ animationDelay: `${delay}ms` }}>
      <div className="bg-white rounded-2xl p-6 shadow-md text-center hover:shadow-lg transition-shadow duration-300">
        <div className="text-3xl md:text-4xl font-extrabold text-amber-600 mb-1">
          {started ? count.toLocaleString() : '0'}{stat.suffix}
        </div>
        <div className="text-gray-500 text-sm mt-1 mb-4">{stat.label}</div>
        {/* Progress bar */}
        <div className="w-full h-2 bg-amber-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-1000"
            style={{
              width: started ? `${stat.pct}%` : '0%',
              animation: started ? `progressFill 1.5s ease-out` : 'none',
            }}
          />
        </div>
      </div>
    </div>
  );
}

function ContactSection() {
  const { ref, visible } = useReveal();
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
      <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="bg-white rounded-3xl shadow-xl p-10 md:p-16 text-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-amber-100 opacity-50" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-orange-100 opacity-50" />

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 relative z-10">
            <span className="gradient-text">Свяжитесь с нами</span>
          </h2>
          <p className="text-gray-600 mb-10 max-w-lg mx-auto text-lg relative z-10">
            Хотите стать партнёром или участником программ? Мы в Алматы и всегда рады сотрудничеству.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm relative z-10">
            {[
              { icon: '🌐', text: 'iteachme.kz' },
              { icon: '📸', text: '@iteachme.kz' },
              { icon: '📍', text: 'Алматы, Казахстан' },
            ].map((c) => (
              <span
                key={c.text}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 font-medium shadow-sm hover:shadow-md hover:scale-105 transition-all duration-200 cursor-default"
              >
                {c.icon} {c.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
