import Image from "next/image";
import { profile } from "@/data/cv";

const stars = Array.from({ length: 70 }, (_, i) => {
  const x = (i * 397) % 1600;
  const y = (i * 131) % 340;
  return { x, y, r: i % 5 ? 0.8 : 1.6, o: +(1 - y / 340).toFixed(2) };
});

export default function HeroBackground() {
  if (profile.heroImage) {
    return (
      <div className="absolute inset-0 isolate">
        <Image
          src={profile.heroImage}
          alt=""
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover"
          style={{ filter: "grayscale(0.5) contrast(1.05)" }}
        />
        {/* Brand tint: pulls the photo's warm colours into the site's navy/teal palette. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70"
          style={{ background: "#1e4a63", mixBlendMode: "color" }}
        />
        {/* Soft teal glow behind the headline, echoing the accent colour. */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 50% 42%, rgb(94 234 212 / 0.10), transparent 70%)",
          }}
        />
        {/* Legibility scrim (see .hero-scrim in globals.css). */}
        <div aria-hidden="true" className="hero-scrim absolute inset-0" />
      </div>
    );
  }

  // Placeholder landscape until the real photo arrives.
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1120" />
          <stop offset=".4" stopColor="#172554" />
          <stop offset=".7" stopColor="#1e3a8a" />
          <stop offset=".88" stopColor="#3b82a0" />
          <stop offset="1" stopColor="#5eead4" />
        </linearGradient>
        <radialGradient id="sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ccfbf1" />
          <stop offset=".25" stopColor="#99f6e4" />
          <stop offset="1" stopColor="#2dd4bf" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5eead4" stopOpacity="0" />
          <stop offset="1" stopColor="#5eead4" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b6a8a" />
          <stop offset="1" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#sky)" />
      <g fill="#fff" opacity=".55">
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o} />
        ))}
      </g>
      <circle cx="1060" cy="600" r="300" fill="url(#sun)" />
      <circle cx="1060" cy="600" r="46" fill="#e0fdf8" />
      <path d="M0 560 L120 520 L210 545 L330 470 L420 505 L520 430 L640 520 L760 470 L880 540 L1000 500 L1120 545 L1250 480 L1380 530 L1500 470 L1600 510 V700 H0Z" fill="#334a7a" opacity=".55" />
      <rect y="470" width="1600" height="160" fill="url(#haze)" />
      <path d="M0 640 L160 580 L300 620 L430 540 L560 610 L700 560 L860 630 L990 575 L1140 640 L1290 580 L1440 630 L1600 590 V720 H0Z" fill="#1e2f55" />
      <rect y="660" width="1600" height="140" fill="url(#lake)" />
      <g fill="#ccfbf1" opacity=".55">
        <rect x="1000" y="672" width="120" height="3" rx="1.5" />
        <rect x="1020" y="690" width="80" height="3" rx="1.5" />
        <rect x="1035" y="708" width="50" height="2" rx="1" />
        <rect x="1045" y="724" width="30" height="2" rx="1" />
      </g>
      <path d="M0 760 Q120 720 260 745 L380 705 L520 760 Q700 730 860 770 L1000 740 Q1200 790 1380 750 L1600 770 V1000 H0Z" fill="#131c33" />
      <path fill="#0c1324" d="M140 760 l18 -70 l18 70z M175 765 l14 -52 l14 52z M1380 760 l20 -80 l20 80z M1420 768 l14 -50 l14 50z M1460 770 l11 -38 l11 38z" />
      <path d="M0 860 Q400 820 800 850 T1600 840 V1000 H0Z" fill="#0f172a" />
      <path d="M0 930 Q500 900 900 925 T1600 915 V1000 H0Z" fill="#0f172a" />
    </svg>
  );
}
