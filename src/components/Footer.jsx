import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { CLINIC_PHONE, PHARMACY } from '../data/content';
import { useMagnetic } from '../hooks/useMagnetic';
import SocialLinks from './SocialLinks';
import { prefersReducedMotion } from '../lib/utils';

const MARQUEE = ['Thyroid', 'Asthma', 'Migraine', 'Joint Pain', 'Eczema', 'Digestive Care', "Women's Health", 'Child Health', "Cupping Therapy", "Acupuncture"];
const WORD = 'Dr. Thaj';
/* consultation + pharmacy hours (days and sessions), read from content.js → PHARMACY.hours. A row with no time is skipped.
   When every row runs on the same days, the days are shown once under the heading to save space. */
const HOURS = PHARMACY.hours.filter((h) => h.time);
const SAME_DAYS = HOURS.length > 0 && HOURS.every((h) => h.days === HOURS[0].days);

const colHead = 'mb-3 text-xs font-semibold uppercase tracking-[.14em] text-mint';

export default function Footer() {
  const ft = useRef(null);
  const cta = useRef(null);
  useMagnetic(cta);

  /* Reveals are started by an IntersectionObserver, not ScrollTrigger. The footer mounts while sections above it are still
     loading, so a stored scroll position can end up beyond the real end of the page and the name would stay hidden.
     The observer always looks at where the element actually is. */
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    const observers = [];
    const ctx = gsap.context(() => {
      const defaults = { ease: 'power3.out' };
      /* The huge top margin makes "intersecting" mean "reached OR already scrolled past", so a fast jump to the page end
         can't leave anything hidden. `replay`: reset once the element is back below the screen, so it plays again. */
      const reveal = (selector, tl, replay = false) => {
        const io = new IntersectionObserver(([e]) => {
          if (e.isIntersecting) {
            tl.play();
            if (!replay) io.disconnect();
          } else if (replay) tl.pause(0);
        }, { rootMargin: '100000px 0px -5% 0px' });
        io.observe(ft.current.querySelector(selector));
        observers.push(io);
      };
      reveal('.ft-marquee', gsap.timeline({ paused: true, defaults })
        .from('.ft-marquee', { opacity: 0, duration: 0.8 }));
      reveal('.ft-cta', gsap.timeline({ paused: true, defaults })
        .from('.ft-cta > *', { y: 24, opacity: 0, duration: 0.6, stagger: 0.1 })
        .from('.ft-grid > *', { y: 20, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.3'));
      reveal('.ft-word', gsap.timeline({ paused: true })
        .fromTo('.ft-letter', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out', stagger: 0.06 }), true);
    }, ft);
    return () => { observers.forEach((io) => io.disconnect()); ctx.revert(); };
  }, []);

  return (
    <footer
      id="siteFooter" ref={ft} data-nav-dark
      className="relative m-2.5 flex flex-col overflow-hidden rounded-[28px] bg-[radial-gradient(110%_80%_at_0%_0%,#254033_0%,#14211a_55%,#0d1511_100%)] px-12 pb-[14px] pt-9 text-p3
                 max-[900px]:rounded-[22px] max-[900px]:px-6 max-[900px]:pb-4 max-[900px]:pt-8 max-[520px]:m-2 max-[520px]:px-[18px] max-[520px]:pb-3.5 max-[520px]:pt-7"
    >
      <span aria-hidden="true" className="orb pause-offscreen -right-20 -top-[140px] h-[420px] w-[420px] animate-ft-float bg-accent/35 motion-reduce:animate-none" />
      <span aria-hidden="true" className="orb pause-offscreen -bottom-[120px] -left-20 h-[340px] w-[340px] animate-ft-float-rev bg-accent-light/[.12] motion-reduce:animate-none" />

      {/* the call to action: one big line and the two ways to act */}
      <div className="ft-cta relative z-[1] mx-auto shrink-0 grid w-full max-w-[1120px] items-end gap-6 border-b border-white/[.12] pb-7 lg:grid-cols-[1.35fr_.65fr] lg:gap-14 max-[900px]:pb-6">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-mint">
            <span aria-hidden="true" className="h-px w-8 bg-mint" />
            Minjur, Chennai
          </p>
          <h2 className="m-0 font-display text-[clamp(30px,3.9vw,54px)] font-normal leading-[1.04] tracking-[-.02em] text-white">
            Treat the person <em className="text-accent-light">as whole.</em>
          </h2>
        </div>
        <div className="flex flex-col gap-3 lg:items-end">
          <a
            ref={cta} href="#booking"
            className="ft-cta-btn relative inline-flex items-center gap-3.5 overflow-hidden rounded-full bg-white py-[5px] pl-[26px] pr-[5px] text-[15px] font-semibold text-p9 no-underline will-change-transform [isolation:isolate] max-lg:w-full max-lg:justify-between"
          >
            <span>Book appointment</span>
            <i aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-p9 pb-0.5 text-xl not-italic leading-none text-white [transition:transform_.4s_cubic-bezier(.34,1.4,.64,1)]">&rarr;</i>
          </a>
          <a
            href={`tel:${CLINIC_PHONE.tel}`} aria-label={`Call us on ${CLINIC_PHONE.display}`}
            className="inline-flex items-center gap-2.5 py-2 text-[15px] font-medium text-white/85 no-underline transition-colors duration-200 hover:text-accent-light
                       max-lg:min-h-12 max-lg:w-full max-lg:justify-center max-lg:rounded-full max-lg:border max-lg:border-white/30 max-lg:bg-white/10 max-lg:px-6 max-lg:py-0 max-lg:font-semibold max-lg:text-white max-lg:active:bg-white/20 max-lg:hover:bg-white/20 max-lg:hover:text-white
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.08 3.4 2 2 0 0 1 3.05 1.22h3a2 2 0 0 1 2 1.72c.127.96.36 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.07a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Call {CLINIC_PHONE.display}
          </a>
        </div>
      </div>

      {/* three quiet blocks: who we are, where to go, when we are open */}
      <div className="ft-grid relative z-[1] mx-auto shrink-0 grid w-full max-w-[1120px] grid-cols-[1.1fr_1fr_1fr] items-start gap-10 pt-7 max-[900px]:grid-cols-2 max-[900px]:gap-x-8 max-[900px]:gap-y-9 max-[900px]:pt-8 max-[560px]:grid-cols-1">
        <div className="max-[900px]:col-span-full">
          <img src="/assets/doctors/clinic_logo_og_nav_crop.webp" alt="Dr. Thaj Homoeo Clinic" width="271" height="234" loading="lazy" decoding="async" className="mb-4 h-[72px] w-auto max-[520px]:h-16" />
          <p className="max-w-[300px] text-[15px] leading-[1.7] text-p5">
            Personalised homoeopathic care in Minjur, Chennai — treat the person as whole.
          </p>
          <SocialLinks className="mt-5" />
        </div>

        <nav aria-label="Quick links">
          <h3 className={colHead}>Explore</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
            {[['#home', 'Home'], ['#about', 'About'], ['#doctors', 'Doctor'], ['#treatments', 'Treatments'], ['#journey', 'Care journey'], ['#testimonials', 'Reviews & social'], ['#faq', 'FAQ']].map(([h, l]) => (
              <li key={h}><a href={h} className="ft-link">{l}</a></li>
            ))}
          </ul>
        </nav>

        {HOURS.length > 0 && (
          <div className="rounded-[20px] border border-white/[.12] bg-white/[.06] p-4 max-[900px]:col-span-full">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-mint">
              Opening hours{SAME_DAYS && <span className="ml-2 font-medium normal-case tracking-normal text-p3">· {HOURS[0].days}</span>}
            </h3>
            <div className="grid gap-x-6 gap-y-2.5 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
              {HOURS.map((h) => (
                <div key={h.key || h.label}>
                  <p className="text-[14.5px] font-bold uppercase tracking-[.08em] text-accent-light">{h.label}{!SAME_DAYS && <span className="ml-2 font-medium normal-case tracking-normal text-p3">· {h.days}</span>}</p>
                  {h.time.split(', ').map((t) => <p key={t} className="text-[14px] leading-[1.55] text-p3">{t}</p>)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* scrolling treatments strip */}
      <div className="ft-marquee group relative z-[1] shrink-0 -mx-12 mt-6 overflow-hidden border-y border-white/[.12] py-3 max-[900px]:-mx-6 max-[520px]:-mx-[18px]" aria-hidden="true">
        <div className="pause-offscreen flex w-max animate-ft-scroll motion-reduce:animate-none group-hover:[animation-play-state:paused]">
          {[...MARQUEE, ...MARQUEE].map((w, i) => (
            <span key={i} className="flex items-center whitespace-nowrap font-display text-[clamp(18px,2.2vw,28px)] text-white/55 after:mx-8 after:text-[.5em] after:text-accent after:content-['✦']">
              {w}
            </span>
          ))}
        </div>
      </div>

      {/* giant wordmark */}
      <div
        aria-hidden="true"
        className="ft-word relative z-[1] shrink-0 -mx-2.5 flex select-none items-end justify-center overflow-hidden whitespace-nowrap pb-[.1em] pt-[.04em] font-display text-[min(14vw,18svh)] leading-[1.1]"
      >
        {[...WORD].map((ch, i) => <span key={i} className="ft-letter">{ch === ' ' ? '\u00A0' : ch}</span>)}
      </div>

      <div className="relative z-[1] mx-auto flex w-full max-w-[1120px] shrink-0 items-center justify-between gap-4 border-t border-white/[.12] pt-4 text-[12.5px] text-p5">
        <span>© {new Date().getFullYear()} Dr. Thaj Homoeo Clinic. All rights reserved.</span>
        <button
          type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/25 bg-white/[.08] text-white
                     [transition:background_.3s,color_.3s,transform_.4s_cubic-bezier(.34,1.4,.64,1)] hover:-translate-y-[5px] hover:bg-accent-light hover:text-p9"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </button>
      </div>
    </footer>
  );
}