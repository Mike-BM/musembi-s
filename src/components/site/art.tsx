import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Original brand illustrations (navy and gold). Inline SVG, so there are no extra
 * image downloads and they stay sharp on every screen. They are decorative: the
 * text beside each one carries the meaning, so screen readers skip them.
 */

const NAVY = "var(--primary-deep)";
const BLUE = "var(--primary)";
const GOLD = "var(--gold)";
const SOFT = "var(--gold-soft)";
const PALE = "var(--secondary)";
const WHITE = "#fff";
const LEAF = "#3f7d5a";
const LEAF_LIGHT = "#79ab8a";

export type SceneName =
  | "tuition"
  | "teaching"
  | "consultancy"
  | "research"
  | "language"
  | "digital"
  | "environment"
  | "mentorship"
  | "curriculum"
  | "career"
  | "resources"
  | "workshop"
  | "projects";

const SCENES: Record<SceneName, ReactNode> = {
  // Open book, graduation cap and pencil
  tuition: (
    <>
      <path
        d="M62 128c34-14 66-12 96 6v40c-30-18-62-20-96-6z"
        fill={WHITE}
        stroke={NAVY}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M254 128c-34-14-66-12-96 6v40c30-18 62-20 96-6z"
        fill={WHITE}
        stroke={NAVY}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M78 140c22-6 43-4 63 5M78 153c22-6 43-4 63 5M175 145c20-9 41-11 63-5M175 158c20-9 41-11 63-5"
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".45"
      />
      <path d="M158 38 222 64l-64 26-64-26z" fill={NAVY} />
      <path d="M124 80v22c18 15 50 15 68 0V80l-34 14z" fill={BLUE} />
      <path d="M212 68v34" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
      <path d="m206 100h12l3 16h-18z" fill={GOLD} />
      <g transform="rotate(35 266 92)">
        <rect x="259" y="52" width="14" height="62" rx="2" fill={GOLD} />
        <path d="m259 114 7 16 7-16z" fill={SOFT} />
        <path d="m263 123 3 7 3-7z" fill={NAVY} />
        <rect x="259" y="52" width="14" height="10" rx="2" fill={BLUE} />
      </g>
    </>
  ),
  // Teaching board with a lesson chart, books and an apple
  teaching: (
    <>
      <path d="M96 150 80 180M224 150l16 30" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
      <rect x="58" y="34" width="204" height="120" rx="8" fill={NAVY} />
      <rect x="68" y="44" width="184" height="100" rx="4" fill={WHITE} />
      <path d="M84 64h70M84 78h52" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />
      <rect x="88" y="110" width="16" height="22" rx="2" fill={BLUE} opacity=".45" />
      <rect x="112" y="98" width="16" height="34" rx="2" fill={BLUE} opacity=".7" />
      <rect x="136" y="86" width="16" height="46" rx="2" fill={BLUE} />
      <circle cx="206" cy="94" r="24" fill={SOFT} />
      <path d="M206 94V70a24 24 0 0 1 21 36z" fill={GOLD} />
      <rect x="234" y="166" width="58" height="14" rx="3" fill={BLUE} />
      <rect x="240" y="153" width="50" height="13" rx="3" fill={GOLD} />
      <path
        d="M45 158c8-8 22-2 19 10-2 10-8 15-13 12-2-1-4-1-6 0-5 3-11-2-13-12-3-12 5-18 13-10z"
        fill="#b8493f"
      />
      <path
        d="M45 156c0-6 3-10 8-12"
        fill="none"
        stroke={LEAF}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  // Two-way conversation and a compass for guidance
  consultancy: (
    <>
      <path
        d="M52 44h116a10 10 0 0 1 10 10v52a10 10 0 0 1-10 10H98l-28 24v-24H52a10 10 0 0 1-10-10V54a10 10 0 0 1 10-10z"
        fill={NAVY}
      />
      <path
        d="M62 66h96M62 80h74M62 94h86"
        stroke={WHITE}
        strokeWidth="5"
        strokeLinecap="round"
        opacity=".85"
      />
      <path
        d="M158 94h108a10 10 0 0 1 10 10v44a10 10 0 0 1-10 10h-14v22l-27-22h-67a10 10 0 0 1-10-10v-44a10 10 0 0 1 10-10z"
        fill={WHITE}
        stroke={NAVY}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="212" cy="126" r="22" fill={SOFT} stroke={GOLD} strokeWidth="3" />
      <path d="m224 114-8 16-16 8 8-16z" fill={GOLD} />
      <circle cx="212" cy="126" r="3" fill={NAVY} />
      <circle cx="244" cy="52" r="14" fill={GOLD} />
      <path
        d="M244 26v6M244 72v6M218 52h6M264 52h6"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  // Report with a chart under a magnifying glass
  research: (
    <>
      <rect
        x="66"
        y="30"
        width="132"
        height="152"
        rx="8"
        fill={WHITE}
        stroke={NAVY}
        strokeWidth="3"
      />
      <path
        d="M84 52h72M84 66h94M84 80h82"
        stroke={BLUE}
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".5"
      />
      <path d="M86 160V102M86 160h92" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
      <path
        d="m94 148 22-18 20 8 34-34"
        fill="none"
        stroke={GOLD}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="116" cy="130" r="4" fill={NAVY} />
      <circle cx="136" cy="138" r="4" fill={NAVY} />
      <circle cx="170" cy="104" r="4" fill={NAVY} />
      <path d="m238 138 34 34" stroke={NAVY} strokeWidth="13" strokeLinecap="round" />
      <circle
        cx="218"
        cy="116"
        r="34"
        fill={PALE}
        fillOpacity=".75"
        stroke={NAVY}
        strokeWidth="7"
      />
      <path
        d="M204 126v-10M218 126v-24M232 126v-16"
        stroke={BLUE}
        strokeWidth="7"
        strokeLinecap="round"
      />
    </>
  ),
  // Professional document with English and Kiswahili speech bubbles
  language: (
    <>
      <rect
        x="46"
        y="36"
        width="112"
        height="144"
        rx="8"
        fill={WHITE}
        stroke={NAVY}
        strokeWidth="3"
      />
      <circle cx="76" cy="66" r="14" fill={SOFT} stroke={GOLD} strokeWidth="3" />
      <path
        d="M100 60h40M100 73h28M64 100h76M64 114h60M64 128h76M64 142h48M64 156h68"
        stroke={BLUE}
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".5"
      />
      <path
        d="M176 46h82a10 10 0 0 1 10 10v34a10 10 0 0 1-10 10h-52l-20 18v-18h-10a10 10 0 0 1-10-10V56a10 10 0 0 1 10-10z"
        fill={NAVY}
      />
      <text
        x="217"
        y="82"
        textAnchor="middle"
        fontSize="26"
        fontWeight="700"
        fill={WHITE}
        fontFamily="Manrope, sans-serif"
      >
        EN
      </text>
      <path
        d="M196 112h82a10 10 0 0 1 10 10v34a10 10 0 0 1-10 10h-10v18l-20-18h-52a10 10 0 0 1-10-10v-34a10 10 0 0 1 10-10z"
        fill={GOLD}
      />
      <text
        x="237"
        y="148"
        textAnchor="middle"
        fontSize="26"
        fontWeight="700"
        fill={NAVY}
        fontFamily="Manrope, sans-serif"
      >
        SW
      </text>
    </>
  ),
  // Laptop showing an online lesson
  digital: (
    <>
      <rect x="72" y="52" width="176" height="108" rx="10" fill={NAVY} />
      <rect x="82" y="62" width="156" height="88" rx="4" fill={WHITE} />
      <circle cx="136" cy="102" r="24" fill={GOLD} />
      <path d="m129 90 20 12-20 12z" fill={WHITE} />
      <path
        d="M174 86h46M174 102h36M174 118h42"
        stroke={BLUE}
        strokeWidth="5"
        strokeLinecap="round"
        opacity=".55"
      />
      <path d="M46 164h228l-10 12a8 8 0 0 1-6 3H62a8 8 0 0 1-6-3z" fill={BLUE} />
      <path
        d="M142 38c11-10 25-10 36 0M130 26c18-17 42-17 60 0"
        fill="none"
        stroke={GOLD}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </>
  ),
  // Hands-on tree growing on the hills
  environment: (
    <>
      <circle cx="244" cy="58" r="24" fill={GOLD} />
      <path d="M24 180c40-52 92-56 140-14 36-40 90-46 132 14z" fill={LEAF_LIGHT} />
      <path d="M24 180c56-28 108-24 150-4 40-18 80-18 122 4z" fill={LEAF} />
      <path d="M126 166V92" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
      <path d="M126 116c-30 2-46-14-48-38 28-2 46 12 48 38z" fill={LEAF} />
      <path d="M126 96c2-32 22-48 52-48 0 30-20 48-52 48z" fill={LEAF_LIGHT} />
      <path
        d="M126 116 98 94M126 96l30-28"
        stroke={WHITE}
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".8"
      />
      <path d="M206 168v-24" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
      <circle cx="206" cy="134" r="18" fill={LEAF_LIGHT} stroke={NAVY} strokeWidth="2" />
    </>
  ),
  // Mentor and learner climbing towards a goal
  mentorship: (
    <>
      <path d="M44 178h72v-26h60v-26h60v-26h44v78z" fill={BLUE} opacity=".25" />
      <path d="M252 100V42" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
      <path d="M254 44h38l-10 13 10 13h-38z" fill={GOLD} />
      <circle cx="98" cy="84" r="17" fill={NAVY} />
      <path d="M70 152v-18c0-38 56-38 56 0v18z" fill={NAVY} />
      <circle cx="160" cy="70" r="14" fill={GOLD} />
      <path d="M138 126v-14c0-32 44-32 44 0v14z" fill={GOLD} />
      <path
        d="M118 112c14-2 22-8 30-16"
        fill="none"
        stroke={NAVY}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M188 80c14-16 30-22 48-22m-10-8 11 8-9 10"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  // Curriculum checklist on a clipboard
  curriculum: (
    <>
      <rect x="86" y="34" width="148" height="152" rx="10" fill={NAVY} />
      <rect x="96" y="48" width="128" height="128" rx="4" fill={WHITE} />
      <rect x="132" y="24" width="56" height="26" rx="6" fill={GOLD} />
      {[68, 100, 132].map((y) => (
        <g key={y}>
          <rect
            x="110"
            y={y}
            width="20"
            height="20"
            rx="4"
            fill={SOFT}
            stroke={GOLD}
            strokeWidth="2"
          />
          <path
            d={`m114 ${y + 10} 5 5 9-10`}
            fill="none"
            stroke={NAVY}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={`M142 ${y + 6}h66M142 ${y + 15}h46`}
            stroke={BLUE}
            strokeWidth="4"
            strokeLinecap="round"
            opacity=".5"
          />
        </g>
      ))}
      <circle cx="248" cy="150" r="24" fill={GOLD} />
      <path
        d="m236 150 9 9 16-18"
        fill="none"
        stroke={WHITE}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  // Briefcase and profile card for careers
  career: (
    <>
      <rect
        x="60"
        y="32"
        width="120"
        height="78"
        rx="8"
        fill={WHITE}
        stroke={NAVY}
        strokeWidth="3"
      />
      <circle cx="88" cy="60" r="13" fill={SOFT} stroke={GOLD} strokeWidth="3" />
      <path
        d="M112 54h50M112 68h34M76 90h86"
        stroke={BLUE}
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".5"
      />
      <path
        d="M160 100V86a8 8 0 0 1 8-8h40a8 8 0 0 1 8 8v14"
        fill="none"
        stroke={NAVY}
        strokeWidth="7"
      />
      <rect x="112" y="98" width="152" height="84" rx="10" fill={NAVY} />
      <path d="M112 126c48 22 104 22 152 0" fill="none" stroke={BLUE} strokeWidth="4" />
      <rect x="176" y="130" width="24" height="20" rx="4" fill={GOLD} />
      <path d="m248 28 7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill={GOLD} />
    </>
  ),
  // Stack of study guides and a pencil for content development
  resources: (
    <>
      <rect
        x="104"
        y="30"
        width="108"
        height="138"
        rx="6"
        fill={BLUE}
        opacity=".3"
        transform="rotate(-9 158 99)"
      />
      <rect
        x="108"
        y="34"
        width="108"
        height="140"
        rx="6"
        fill={GOLD}
        transform="rotate(5 162 104)"
      />
      <rect
        x="96"
        y="38"
        width="112"
        height="144"
        rx="6"
        fill={WHITE}
        stroke={NAVY}
        strokeWidth="3"
      />
      <rect x="110" y="54" width="84" height="42" rx="4" fill={SOFT} />
      <path d="m114 92 24-22 18 15 14-11 20 18z" fill={BLUE} />
      <circle cx="178" cy="66" r="6" fill={GOLD} />
      <path
        d="M112 114h80M112 128h62M112 142h74M112 156h42"
        stroke={BLUE}
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".5"
      />
      <g transform="rotate(42 238 128)">
        <rect x="230" y="76" width="16" height="78" rx="2" fill={NAVY} />
        <path d="m230 154 8 20 8-20z" fill={GOLD} />
        <rect x="230" y="76" width="16" height="12" rx="2" fill={GOLD} />
      </g>
    </>
  ),
  // Facilitator's screen with participants
  workshop: (
    <>
      <rect
        x="82"
        y="26"
        width="156"
        height="90"
        rx="8"
        fill={WHITE}
        stroke={NAVY}
        strokeWidth="4"
      />
      <circle cx="160" cy="62" r="17" fill={GOLD} />
      <path d="M153 80h14M155 88h10" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
      <path
        d="M160 34v-1M128 62h8M184 62h8M137 40l6 6M183 40l-6 6"
        stroke={GOLD}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M108 100h104" stroke={BLUE} strokeWidth="4" strokeLinecap="round" opacity=".45" />
      {[
        [78, NAVY],
        [160, BLUE],
        [242, NAVY],
      ].map(([x, c]) => (
        <g key={x} transform={`translate(${x} 0)`} fill={String(c)}>
          <circle cx="0" cy="142" r="15" />
          <path d="M-27 190v-8c0-30 54-30 54 0v8z" />
        </g>
      ))}
    </>
  ),
  // Connected partners around a shared project
  projects: (
    <>
      <path
        d="M160 106 84 56M160 106l76-50M160 106l-76 52M160 106l76 52M84 56h152M84 158h152"
        stroke={BLUE}
        strokeWidth="3"
        strokeDasharray="6 6"
        opacity=".6"
      />
      <circle cx="160" cy="106" r="34" fill={NAVY} />
      <path
        d="m144 106 11 12 22-24"
        fill="none"
        stroke={GOLD}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [84, 56],
        [236, 56],
        [84, 158],
        [236, 158],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="23" fill={WHITE} stroke={NAVY} strokeWidth="3" />
          <circle cx={x} cy={y! - 6} r="7" fill={GOLD} />
          <path d={`M${x! - 12} ${y! + 13}c0-15 24-15 24 0z`} fill={GOLD} />
        </g>
      ))}
    </>
  ),
};

export function Scene({ name, className }: { name: SceneName; className?: string }) {
  return (
    <svg
      viewBox="0 0 320 200"
      aria-hidden="true"
      focusable="false"
      className={cn("block h-auto w-full bg-secondary", className)}
    >
      <rect width="320" height="200" fill={PALE} />
      <circle cx="160" cy="108" r="86" fill={SOFT} opacity=".55" />
      {SCENES[name]}
    </svg>
  );
}

/** Home page illustration: a sunrise over books, with a path leading forward. */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 300"
      aria-hidden="true"
      focusable="false"
      className={cn("block h-auto w-full", className)}
    >
      <rect width="440" height="300" fill={PALE} />
      <circle cx="220" cy="190" r="118" fill={SOFT} />
      <circle cx="220" cy="190" r="76" fill={GOLD} opacity=".55" />
      <path
        d="M220 52V30M138 78l-14-18M302 78l14-18M82 134l-21-9M358 134l21-9"
        stroke={GOLD}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M0 232c70-52 140-48 220-8 78-44 152-44 220 4v72H0z" fill={BLUE} opacity=".28" />
      <path d="M0 252c80-30 156-26 220 2 70-30 142-30 220-4v50H0z" fill={NAVY} />
      <path
        d="M204 300c-6-24 46-28 32-46-8-10-26-12-16-24"
        fill="none"
        stroke={GOLD}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="2 14"
      />
      {/* books */}
      <g stroke={NAVY} strokeWidth="3">
        <rect x="52" y="224" width="108" height="22" rx="4" fill={BLUE} />
        <rect x="62" y="202" width="96" height="22" rx="4" fill={GOLD} />
        <rect x="56" y="180" width="90" height="22" rx="4" fill={WHITE} />
      </g>
      <path
        d="M72 191h48M78 213h52M68 235h60"
        stroke={NAVY}
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".35"
      />
      {/* graduation cap */}
      <path d="m100 130 52 21-52 21-52-21z" fill={NAVY} />
      <path d="M74 165v12c14 11 38 11 52 0v-12l-26 11z" fill={BLUE} />
      <path d="M142 155v22" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
      <circle cx="142" cy="181" r="5" fill={GOLD} />
      {/* growing plant */}
      <path d="M330 220v-72" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
      <path d="M330 184c-28 2-42-12-44-34 26-2 42 10 44 34z" fill={LEAF} />
      <path d="M330 160c2-28 20-42 46-42 0 26-18 42-46 42z" fill={LEAF_LIGHT} />
      <path
        d="M304 218h52l-7 34h-38z"
        fill={GOLD}
        stroke={NAVY}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* open book */}
      <path
        d="M166 178c20-9 38-7 54 4v36c-16-11-34-13-54-4zM274 178c-20-9-38-7-54 4v36c16-11 34-13 54-4z"
        fill={WHITE}
        stroke={NAVY}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
