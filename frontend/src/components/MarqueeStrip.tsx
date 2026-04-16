'use client';

const TAGS = [
  'Custom Tailoring',
  'Monogram Design',
  'Bespoke Garments',
  'Agbada',
  'Ankara Print',
  'Native Wear',
  'Suits & Blazers',
  'Wedding Attire',
  'Cap & Fila',
  'Embroidery',
];

export default function MarqueeStrip() {
  const doubled = [...TAGS, ...TAGS];
  return (
    <div className="bg-[#0B7B8A] overflow-hidden py-3.5 select-none">
      <div className="flex items-center animate-marquee whitespace-nowrap will-change-transform">
        {doubled.map((tag, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-3">
            <span className="text-black text-[11px] font-bold uppercase tracking-[0.3em]">{tag}</span>
            <span className="text-black/30 text-base" aria-hidden>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
