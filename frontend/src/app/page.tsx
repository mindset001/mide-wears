import Link from "next/link";
import Image from "next/image";
import { Scissors, ArrowRight, Award, Users, Palette, Quote, ChevronDown } from "lucide-react";
import { FadeUp, SlideLeft, SlideRight, Stagger, StaggerChild, ScaleIn } from "@/components/animations";
import MarqueeStrip from "@/components/MarqueeStrip";

const IMG = {
  heroModel:  'https://images.pexels.com/photos/8526759/pexels-photo-8526759.jpeg?auto=compress&cs=tinysrgb&w=1400',
  aboutModel: 'https://images.pexels.com/photos/30452330/pexels-photo-30452330.jpeg?auto=compress&cs=tinysrgb&w=800',
  stripA:     'https://images.unsplash.com/photo-1763823132558-cbff67da4beb?q=80&w=600&auto=format&fit=crop',
  stripB:     'https://images.unsplash.com/photo-1579710754366-bb9665344096?q=80&w=600&auto=format&fit=crop',
  stripC:     'https://images.pexels.com/photos/34417803/pexels-photo-34417803.jpeg?auto=compress&cs=tinysrgb&w=600',
  stripD:     'https://images.unsplash.com/photo-1612353323719-a6a63b2e35d3?q=80&w=600&auto=format&fit=crop',
};

// Server-side internal URL — no CORS needed
const BACKEND = 'http://localhost:5000/api';

async function getHomepageContent() {
  const defaults = {
    heroTitle: 'Mide Wears',
    motto: 'Your Choice, Our Craft',
    heroSubtitle: 'Expert Tailoring & Monogram Design',
    description: 'Expert tailoring and bespoke monogram designing in Osogbo. We create exquisitely fitted garments that blend time-honored craftsmanship with contemporary elegance.',
    services: [
      { title: 'Custom Tailoring', description: 'Perfectly fitted garments crafted to your exact measurements and vision.' },
      { title: 'Monogram Design', description: 'Personalized embroidery and monogram artwork that makes every piece uniquely yours.' },
      { title: 'Expert Craftsmanship', description: 'Years of experience in traditional and contemporary tailoring techniques.' },
    ],
  };
  try {
    const res = await fetch(`${BACKEND}/content?section=homepage`, { cache: 'no-store' });
    const data = await res.json();
    const m = data?.data?.metadata;
    if (!m) return defaults;
    return {
      heroTitle: m.heroTitle || defaults.heroTitle,
      motto: m.motto || defaults.motto,
      heroSubtitle: m.heroSubtitle || defaults.heroSubtitle,
      description: m.description || defaults.description,
      services: (Array.isArray(m.services) && m.services.length) ? m.services : defaults.services,
    };
  } catch {
    return defaults;
  }
}

const SERVICE_ICONS = [Scissors, Palette, Award];

async function getTestimonials() {
  try {
    const res = await fetch(`${BACKEND}/admin/testimonials/all`, { cache: 'no-store' });
    const data = await res.json();
    const all: any[] = data.data ?? data ?? [];
    return all.filter((t: any) => t.isPublished);
  } catch {
    return [];
  }
}

const PROCESS_STEPS = [
  { num: '01', title: 'Consultation', body: 'We discuss your vision, style preferences, occasion, and take precise measurements in person or via WhatsApp.' },
  { num: '02', title: 'Design', body: 'Our designers draft patterns and material selections, presenting samples for your approval before cutting begins.' },
  { num: '03', title: 'Crafting', body: 'Every seam is stitched by hand with meticulous attention to structure, drape, and finishing details.' },
  { num: '04', title: 'Delivery', body: 'A final fitting ensures perfect comfort. Your garment is pressed, wrapped, and delivered to you.' },
];

const STATS = [
  { value: '1,000+', label: 'Garments Crafted' },
  { value: '500+', label: 'Monogram Designs' },
  { value: '5+', label: 'Years of Excellence' },
  { value: '5 ★', label: 'Client Satisfaction' },
];

export default async function Home() {
  const [content, testimonials] = await Promise.all([
    getHomepageContent(),
    getTestimonials(),
  ]);

  return (
    <div className="bg-[#FAF8F4] dark:bg-[#0A0A0A] text-[#1A1A1A] dark:text-white min-h-screen overflow-x-hidden transition-colors duration-300">

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[640px] flex flex-col justify-end overflow-hidden">
        {/* Background image + gradient overlays */}
        <div className="absolute inset-0">
          <Image
            src={IMG.heroModel}
            alt="Mide Wears bespoke tailoring — Nigerian man in traditional Agbada"
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/35 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 to-transparent" />
        </div>

        {/* Bottom-anchored content */}
        <div className="container mx-auto px-6 lg:px-16 relative z-10 pb-16 md:pb-24">
          <div className="max-w-3xl">
            <FadeUp delay={0.05}>
              <div className="flex items-center gap-3 mb-8">
                <span className="block h-px w-10 bg-[#0B7B8A]" />
                <span className="text-[#0B7B8A] text-xs uppercase tracking-[0.35em] font-medium">
                  Osogbo, Osun State · Est. 2019
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <h1 className="text-[clamp(4.5rem,13vw,12rem)] font-black leading-[0.87] tracking-tight text-white mb-6">
                {content.heroTitle.split(' ').map((word: string, i: number) => (
                  <span key={i} className="block">{word}</span>
                ))}
              </h1>
            </FadeUp>

            <FadeUp delay={0.35}>
              <div className="flex items-center gap-4 mb-8">
                <span className="block h-px w-8 bg-[#0B7B8A]/60" />
                <p className="text-[#0B7B8A] italic text-xl md:text-2xl font-light tracking-wide">
                  {content.motto}
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.5}>
              <p className="text-white/60 text-base md:text-lg max-w-lg leading-relaxed mb-10 font-light">
                {content.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 bg-[#0B7B8A] text-black px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#CCE8ED] transition-colors duration-300"
                >
                  Book a Consultation
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-3 border border-white/30 text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] hover:border-[#0B7B8A] hover:text-[#0B7B8A] transition-all duration-300"
                >
                  View Our Work
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Stats — floating mid-right, desktop */}
        <FadeUp delay={0.65} className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-8 text-right z-10">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="text-[#0B7B8A] text-3xl font-black leading-none">{stat.value}</div>
              <div className="text-white/35 text-[10px] uppercase tracking-[0.28em] mt-1">{stat.label}</div>
            </div>
          ))}
        </FadeUp>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 md:right-16 z-10 flex flex-col items-center gap-1">
          <div className="h-14 w-px bg-gradient-to-b from-transparent to-white/25" />
          <ChevronDown className="h-4 w-4 text-white/30 animate-bounce" />
        </div>
      </section>

      {/* ── MARQUEE ─────────────────────────────────────────────────────── */}
      <MarqueeStrip />

      {/* ── STATS STRIP — mobile only ─────────────────────────────────── */}
      <section className="lg:hidden border-b border-[#0B7B8A]/20 dark:border-[#0B7B8A]/10 bg-[#F3EDE6]/50 dark:bg-transparent">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-8 px-4 text-center border-[#0B7B8A]/20 dark:border-[#0B7B8A]/10 ${
                  i === 0 ? 'border-r border-b' :
                  i === 1 ? 'border-b' :
                  i === 2 ? 'border-r' : ''
                }`}
              >
                <div className="text-2xl font-bold text-[#0B7B8A] mb-1">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-widest text-[#8C7B6E] dark:text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ───────────────────────────────────────────────────────── */}
      <section className="py-28 md:py-40">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <SlideLeft>
              <div className="flex items-center gap-3 mb-8">
                <span className="block h-px w-12 bg-[#0B7B8A]" />
                <span className="text-[#0B7B8A] text-xs uppercase tracking-[0.3em]">Our Story</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] mb-8">
                Where thread meets<br />
                <span className="text-[#0B7B8A] italic font-normal">tradition</span>
              </h2>
              <p className="text-[#5C524A] dark:text-gray-400 leading-relaxed mb-5 text-base">
                Born in the heart of Osogbo, Mide Wears is a boutique tailoring atelier dedicated to the art of the perfectly fitted garment. Every piece carries the mark of patience, skill, and a deep respect for fabric.
              </p>
              <p className="text-[#5C524A] dark:text-gray-400 leading-relaxed mb-10 text-base">
                From flowing ankara to precision-cut suiting — our master tailors bring both heritage techniques and modern sensibility to every commission.
              </p>
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 text-[#0B7B8A] text-xs uppercase tracking-[0.25em] font-semibold hover:gap-5 transition-all duration-300"
              >
                Our full story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </SlideLeft>

            <SlideRight className="relative hidden lg:block">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={IMG.aboutModel}
                  alt="Man in a flowing Agbada robe — Mide Wears bespoke craftsmanship"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute top-5 left-5 w-10 h-10 border-t-2 border-l-2 border-[#0B7B8A]" />
                <span className="absolute top-5 right-5 w-10 h-10 border-t-2 border-r-2 border-[#0B7B8A]" />
                <span className="absolute bottom-5 left-5 w-10 h-10 border-b-2 border-l-2 border-[#0B7B8A]" />
                <span className="absolute bottom-5 right-5 w-10 h-10 border-b-2 border-r-2 border-[#0B7B8A]" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="h-px w-full bg-[#0B7B8A]/30 mb-4" />
                  <p className="text-[#0B7B8A] italic text-lg tracking-wide opacity-65">&ldquo;{content.motto}&rdquo;</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-44 h-56 border border-[#0B7B8A]/20 -z-[1] pointer-events-none" />
            </SlideRight>
          </div>
        </div>
      </section>

      {/* ── SERVICES ────────────────────────────────────────────────────── */}
      <section className="py-28 md:py-40 bg-[#F3EDE6] dark:bg-[#0D0D0D]">
        <div className="container mx-auto px-6 lg:px-16">
          <FadeUp>
            <div className="flex items-center gap-3 mb-6">
              <span className="block h-px w-12 bg-[#0B7B8A]" />
              <span className="text-[#0B7B8A] text-xs uppercase tracking-[0.3em]">What We Do</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-20 max-w-xl leading-tight">
              Crafted for you,{' '}
              <span className="text-[#0B7B8A] italic font-normal">only</span>
            </h2>
          </FadeUp>

          <Stagger className="grid md:grid-cols-3 gap-6">
            {content.services.map((service: { title: string; description: string }, i: number) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <StaggerChild
                  key={i}
                  className="group relative p-10 bg-white dark:bg-[#111] border border-[#E8DDD0] dark:border-[#222] hover:border-[#0B7B8A]/60 dark:hover:border-[#0B7B8A]/25 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.07)] dark:hover:shadow-none overflow-hidden cursor-default"
                >
                  <span className="absolute -bottom-6 -right-3 text-[9rem] font-black leading-none text-[#0B7B8A]/5 select-none group-hover:text-[#0B7B8A]/10 transition-colors duration-500 pointer-events-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="w-14 h-14 rounded-full border border-[#0B7B8A]/35 flex items-center justify-center mb-10 group-hover:border-[#0B7B8A] group-hover:bg-[#0B7B8A] transition-all duration-500">
                    <Icon className="h-5 w-5 text-[#0B7B8A] group-hover:text-black transition-colors duration-500" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-[#1A1A1A] dark:text-white group-hover:text-[#0B7B8A] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-[#6B6057] dark:text-gray-500 text-sm leading-relaxed relative z-10">
                    {service.description}
                  </p>
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#0B7B8A] group-hover:w-full transition-all duration-700" />
                </StaggerChild>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ── PHOTO STRIP ─────────────────────────────────────────────────── */}
      <section className="overflow-hidden bg-[#0A0A0A]">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {[
            { src: IMG.stripA, alt: 'Traditional Nigerian attire — embroidered cap and patterned fabric', pos: 'object-center', label: 'Traditional' },
            { src: IMG.stripB, alt: 'Nigerian print shirt and cap — casual elegance',                    pos: 'object-center', label: 'Casual / Print' },
            { src: IMG.stripC, alt: 'Nigerian man in regal Agbada — traditional tailoring by Mide Wears', pos: 'object-top',    label: 'Agbada' },
            { src: IMG.stripD, alt: 'Embroidery and sewing craft detail — handmade garment work',        pos: 'object-center', label: 'Embroidery' },
          ].map(({ src, alt, pos, label }, i) => (
            <div key={i} className="relative h-72 md:h-96 group overflow-hidden">
              <Image
                src={src}
                alt={alt}
                fill
                className={`object-cover ${pos} transition-transform duration-700 group-hover:scale-110`}
              />
              <div className="absolute inset-0 bg-black/45 group-hover:bg-black/15 transition-colors duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white border border-white/50 px-4 py-2">
                  {label}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 group-hover:opacity-0 transition-opacity duration-300">
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROCESS ─────────────────────────────────────────────────────── */}
      <section className="py-28 md:py-40 bg-[#FAF8F4] dark:bg-[#0A0A0A]">
        <div className="container mx-auto px-6 lg:px-16">
          <FadeUp>
            <div className="flex items-center gap-3 mb-6">
              <span className="block h-px w-12 bg-[#0B7B8A]" />
              <span className="text-[#0B7B8A] text-xs uppercase tracking-[0.3em]">How It Works</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-24 max-w-lg leading-tight">
              Your journey{' '}
              <span className="text-[#0B7B8A] italic font-normal">from idea to garment</span>
            </h2>
          </FadeUp>

          <Stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {PROCESS_STEPS.map((step) => (
              <StaggerChild key={step.num} className="group">
                <div className="w-14 h-14 rounded-full border-2 border-[#0B7B8A]/30 flex items-center justify-center mb-7 group-hover:border-[#0B7B8A] group-hover:bg-[#0B7B8A] transition-all duration-500">
                  <span className="text-[#0B7B8A] text-sm font-bold group-hover:text-black transition-colors duration-500">{step.num}</span>
                </div>
                <h3 className="text-lg font-bold mb-3 text-[#1A1A1A] dark:text-white group-hover:text-[#0B7B8A] transition-colors duration-300">{step.title}</h3>
                <p className="text-[#6B6057] dark:text-gray-500 text-sm leading-relaxed">{step.body}</p>
              </StaggerChild>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── GALLERY CTA ─────────────────────────────────────────────────── */}
      <section className="py-28 md:py-40 bg-[#F3EDE6] dark:bg-[#0D0D0D]">
        <div className="container mx-auto px-6 lg:px-16">
          <ScaleIn>
            <div className="relative overflow-hidden bg-white dark:bg-[#111] border border-[#0B7B8A]/30 dark:border-[#0B7B8A]/15 p-12 md:p-20 shadow-[0_30px_80px_rgba(0,0,0,0.05)] dark:shadow-none">
              <span className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#0B7B8A]" />
              <span className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#0B7B8A]" />
              <span className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-[#0B7B8A]" />
              <span className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#0B7B8A]" />
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                <div className="max-w-xl text-center lg:text-left">
                  <div className="flex items-center gap-3 mb-6 justify-center lg:justify-start">
                    <span className="block h-px w-12 bg-[#0B7B8A]" />
                    <span className="text-[#0B7B8A] text-xs uppercase tracking-[0.3em]">Our Portfolio</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                    See the work that<br />
                    <span className="text-[#0B7B8A] italic font-normal">speaks for itself</span>
                  </h2>
                  <p className="text-[#5C524A] dark:text-gray-400 leading-relaxed">
                    Browse our full gallery of custom garments, monogram designs, and tailoring commissions — each one a one-of-a-kind creation.
                  </p>
                </div>
                <div className="flex flex-col gap-4 shrink-0">
                  <Link
                    href="/gallery"
                    className="group inline-flex items-center gap-3 bg-[#0B7B8A] text-black px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#CCE8ED] transition-colors duration-300 whitespace-nowrap"
                  >
                    Browse Gallery
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/portfolio"
                    className="group inline-flex items-center gap-3 border border-[#0B7B8A]/40 text-[#0B7B8A] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] hover:border-[#0B7B8A] hover:bg-[#0B7B8A]/5 transition-all duration-300 whitespace-nowrap"
                  >
                    View Portfolio
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </ScaleIn>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────────────────── */}
      {testimonials.length > 0 && (
        <section className="py-28 md:py-40 bg-[#FAF8F4] dark:bg-[#0A0A0A] border-t border-[#0B7B8A]/15 dark:border-[#0B7B8A]/8">
          <div className="container mx-auto px-6 lg:px-16">
            <FadeUp>
              <div className="flex items-center gap-3 mb-6">
                <span className="block h-px w-12 bg-[#0B7B8A]" />
                <span className="text-[#0B7B8A] text-xs uppercase tracking-[0.3em]">Client Stories</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-20 max-w-lg leading-tight">
                Words from those who{' '}
                <span className="text-[#0B7B8A] italic font-normal">wear our work</span>
              </h2>
            </FadeUp>

            <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 6).map((t: any) => (
                <StaggerChild
                  key={t._id}
                  className="group p-8 bg-white dark:bg-[#111] border border-[#E8DDD0] dark:border-[#222] hover:border-[#0B7B8A]/40 dark:hover:border-[#0B7B8A]/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] dark:hover:shadow-none"
                >
                  <Quote className="h-7 w-7 text-[#0B7B8A]/35 mb-6" />
                  <p className="text-[#3A3028] dark:text-gray-300 leading-relaxed mb-8 text-sm italic">
                    &ldquo;{t.testimonialText}&rdquo;
                  </p>
                  <div className="border-t border-[#E8DDD0] dark:border-[#222] pt-5">
                    <div className="font-bold text-[#1A1A1A] dark:text-white text-sm">{t.customerName}</div>
                    {t.rating && (
                      <div className="flex gap-0.5 mt-2">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <span key={s} className={`text-sm ${s < t.rating ? 'text-[#0B7B8A]' : 'text-[#0B7B8A]/20'}`}>★</span>
                        ))}
                      </div>
                    )}
                  </div>
                </StaggerChild>
              ))}
            </Stagger>

            {testimonials.length > 6 && (
              <div className="mt-12 text-center">
                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-3 border border-[#0B7B8A]/50 text-[#0B7B8A] px-8 py-3 text-xs font-semibold uppercase tracking-widest hover:border-[#0B7B8A] hover:bg-[#0B7B8A]/5 transition-all duration-300"
                >
                  Read more stories
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── FINAL CTA ───────────────────────────────────────────────────── */}
      <section className="relative py-36 md:py-52 overflow-hidden">
        <div className="absolute inset-0">
          <Image src={IMG.stripC} alt="" fill className="object-cover object-top" aria-hidden />
          <div className="absolute inset-0 bg-black/80" />
          <div className="absolute inset-0 bg-[#0B7B8A]/8" />
        </div>
        <div className="container mx-auto px-6 lg:px-16 relative z-10 text-center">
          <FadeUp>
            <div className="flex items-center gap-3 justify-center mb-8">
              <span className="h-px w-12 bg-[#0B7B8A]/40" />
              <span className="text-[#0B7B8A] text-xs uppercase tracking-[0.3em]">Ready to Begin?</span>
              <span className="h-px w-12 bg-[#0B7B8A]/40" />
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-[0.93] tracking-tight">
              Let&rsquo;s create something<br />
              <span className="text-[#0B7B8A] italic font-normal">extraordinary</span>
            </h2>
            <p className="text-white/55 text-lg max-w-md mx-auto mb-12 font-light">
              Contact us on WhatsApp or visit our Osogbo atelier to start your commission. Every great garment begins with a conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-[#0B7B8A] text-black px-10 py-4 text-xs font-bold uppercase tracking-[0.18em] hover:bg-white transition-colors duration-300"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="https://wa.me/2348109612952"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 border border-white/25 text-white px-10 py-4 text-xs font-bold uppercase tracking-[0.18em] hover:border-[#0B7B8A] hover:text-[#0B7B8A] transition-all duration-300"
              >
                <Users className="h-4 w-4" />
                Chat on WhatsApp
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

    </div>
  );
}
