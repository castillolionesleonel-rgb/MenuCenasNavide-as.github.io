import React from 'react';

interface CulinaryIllustrationProps {
  type: 'lasagna' | 'spaghetti' | 'wings' | 'apple_salad' | 'bread_drinks';
  title: string;
}

export const CulinaryIllustration: React.FC<CulinaryIllustrationProps> = ({ type, title }) => {
  const palette = {
    lasagna: { bg: 'from-[#2D1418] to-[#170A0D]', accent: '#D4AF37', sub: 'Pasta al Horno · 1 kg' },
    spaghetti: { bg: 'from-[#142D22] to-[#0B1B14]', accent: '#E5C67B', sub: 'Salsa Casera · 1 kg' },
    wings: { bg: 'from-[#361614] to-[#1A0A09]', accent: '#D4AF37', sub: 'Glaseado Artesanal · 3 kg' },
    apple_salad: { bg: 'from-[#193327] to-[#0D1E16]', accent: '#E5C67B', sub: 'Manzana, Nuez y Crema' },
    bread_drinks: { bg: 'from-[#2A2014] to-[#161009]', accent: '#D4AF37', sub: 'Acompañamientos de Temporada' },
  }[type];

  return (
    <div
      role="img"
      aria-label={title}
      className={`relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${palette.bg} p-6 text-center`}
    >
      <div
        className="pointer-events-none absolute inset-3 rounded-lg border border-[#C49A45]/30"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 120 84"
        className="h-24 w-32 drop-shadow-md"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="60" cy="64" rx="46" ry="11" stroke={palette.accent} strokeWidth="1.5" fill="rgba(250,247,240,0.06)" />
        <ellipse cx="60" cy="63" rx="34" ry="7" stroke={palette.accent} strokeWidth="0.9" strokeOpacity="0.6" />

        {type === 'lasagna' && (
          <>
            <rect x="30" y="34" width="60" height="24" rx="4" fill="#8B1E24" stroke={palette.accent} strokeWidth="1.4" />
            <path d="M32 42 Q45 38 60 42 T88 42" stroke="#FAF7F0" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M32 50 Q45 46 60 50 T88 50" stroke="#E5C67B" strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="31" r="4" fill="#2E6F4E" />
          </>
        )}

        {type === 'spaghetti' && (
          <>
            <path d="M32 56 C38 30, 82 30, 88 56 Z" fill="#A3242B" stroke={palette.accent} strokeWidth="1.2" />
            <path d="M40 50 C48 40, 72 40, 80 50" stroke="#E5C67B" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M44 44 C52 36, 68 36, 76 44" stroke="#FAF7F0" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="52" cy="46" r="3" fill="#5D161A" />
            <circle cx="66" cy="43" r="3" fill="#5D161A" />
          </>
        )}

        {type === 'wings' && (
          <>
            <path d="M35 52 C35 38, 52 34, 58 46 C61 52, 50 58, 35 52 Z" fill="#9E2B25" stroke={palette.accent} strokeWidth="1.3" />
            <path d="M60 48 C64 34, 83 34, 86 48 C87 55, 72 58, 60 48 Z" fill="#B23429" stroke={palette.accent} strokeWidth="1.3" />
            <path d="M48 39 C54 28, 68 28, 71 39" stroke="#E5C67B" strokeWidth="1.6" strokeLinecap="round" />
          </>
        )}

        {type === 'apple_salad' && (
          <>
            <path d="M32 50 C34 62, 86 62, 88 50 Z" fill="#FAF7F0" fillOpacity="0.9" stroke={palette.accent} strokeWidth="1.3" />
            <circle cx="50" cy="44" r="8" fill="#B92B34" stroke={palette.accent} strokeWidth="1.1" />
            <circle cx="67" cy="45" r="7" fill="#4D7C5B" stroke={palette.accent} strokeWidth="1.1" />
            <circle cx="59" cy="39" r="3" fill="#C49A45" />
          </>
        )}

        {type === 'bread_drinks' && (
          <>
            <path d="M28 54 C30 37, 58 37, 60 54 Z" fill="#C49A45" stroke="#FAF7F0" strokeWidth="1.2" />
            <path d="M38 44 L42 50 M47 43 L50 50" stroke="#4D2E14" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M68 34 L84 34 L81 56 L71 56 Z" fill="#8B1E24" stroke={palette.accent} strokeWidth="1.3" />
            <path d="M76 26 L76 34" stroke={palette.accent} strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}
      </svg>
      <p className="mt-2 font-display text-lg font-semibold text-[#FAF7F0]">{title}</p>
      <p className="mt-0.5 text-xs tracking-wide text-[#E5C67B]">{palette.sub}</p>
    </div>
  );
};
