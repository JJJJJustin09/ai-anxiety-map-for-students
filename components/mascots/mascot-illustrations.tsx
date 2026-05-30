import { type ResultType } from "@/lib/quiz-data";
import { MASCOT_META } from "@/components/mascots/mascot-data";

interface MascotIllustrationProps {
  type: ResultType;
  className?: string;
}

interface Palette {
  accent: string;
  soft: string;
}

const OUTLINE = "#203447";
const PAPER = "#ffffff";
const SKIN = "#fff5e8";
const SHADOW = "#dbe6f2";

function SceneBase({ soft }: Pick<Palette, "soft">) {
  return (
    <>
      <rect x="18" y="18" width="324" height="204" rx="34" fill={soft} />
      <ellipse cx="180" cy="206" rx="104" ry="13" fill={SHADOW} />
    </>
  );
}

function UpdateMascot({ accent, soft }: Palette) {
  return (
    <>
      <SceneBase soft={soft} />

      <g className="mascot-anim-wiggle">
        <rect
          x="52"
          y="48"
          width="72"
          height="44"
          rx="14"
          fill={PAPER}
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <circle cx="70" cy="70" r="6" fill={accent} />
        <path d="M85 69h26" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M85 79h18" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
      </g>

      <g className="mascot-anim-float">
        <rect
          x="252"
          y="40"
          width="62"
          height="36"
          rx="12"
          fill={PAPER}
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <path d="M270 58h24" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        <path d="M282 50v16" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      </g>

      <g className="mascot-anim-bob" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M134 179l-14 16" />
        <path d="M212 178l16 8" />
        <path d="M131 146l-18 8" />
        <path d="M214 145l20-16" />

        <rect x="138" y="126" width="76" height="58" rx="26" fill={PAPER} />
        <circle cx="176" cy="94" r="41" fill={SKIN} />

        <path d="M162 85c-7-5-17 5-11 13s18 5 18-4c0-4-4-7-8-7" fill="none" />
        <path d="M192 84c-7-5-17 5-11 13s18 5 18-4c0-4-4-7-8-7" fill="none" />
        <path d="M164 113c5 5 16 5 24-1" fill="none" />

        <path d="M220 73c6 7 6 14 2 22" fill="none" />
        <path d="M224 66c3 0 7 3 7 8" fill="none" />
        <circle cx="168" cy="132" r="4" fill={accent} stroke="none" />
        <circle cx="182" cy="144" r="4" fill={accent} stroke="none" />
        <circle cx="192" cy="132" r="4" fill={accent} stroke="none" />
      </g>

      <path d="M274 112h14" stroke={accent} strokeWidth="4" strokeLinecap="round" className="mascot-anim-wiggle" />
      <path d="M286 106h12" stroke={accent} strokeWidth="4" strokeLinecap="round" className="mascot-anim-wiggle" />
    </>
  );
}

function JobMascot({ accent, soft }: Palette) {
  return (
    <>
      <SceneBase soft={soft} />

      <g stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="229" y="125" width="58" height="44" rx="12" fill="#f7fbff" />
        <rect x="236" y="103" width="44" height="32" rx="10" fill="#f1f7ff" />
        <circle cx="250" cy="118" r="4" fill={OUTLINE} stroke="none" />
        <circle cx="266" cy="118" r="4" fill={OUTLINE} stroke="none" />
        <path d="M250 127h16" />
        <path d="M258 91v12" />
        <circle cx="258" cy="87" r="4" fill={accent} stroke="none" className="mascot-anim-bob" />
      </g>

      <g className="mascot-anim-float" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="68" y="139" width="78" height="50" rx="10" fill={PAPER} />
        <path d="M84 160h46" />
        <path d="M84 171h34" />
        <path d="M122 149l12 10" />
      </g>

      <g className="mascot-anim-bob" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M123 180l-8 16" />
        <path d="M197 182l12 12" />

        <rect x="122" y="124" width="76" height="58" rx="26" fill={PAPER} />
        <circle cx="160" cy="92" r="40" fill={SKIN} />

        <path d="M143 87c8-6 15-4 21-1" />
        <path d="M174 82c8-5 15-2 19 3" />
        <circle cx="147" cy="98" r="4" fill={OUTLINE} stroke="none" />
        <circle cx="172" cy="98" r="4" fill={OUTLINE} stroke="none" />
        <path d="M146 117c5-3 11-3 16 0" />

        <path d="M121 142c18 1 30 2 48 5" />
        <path d="M195 136c12-11 25-16 34-16" />

        <path d="M185 75c6 5 8 10 7 16" fill="none" />
        <path d="M188 69c4 0 7 3 8 7" fill="none" />
      </g>

      <rect
        x="129"
        y="140"
        width="70"
        height="44"
        rx="10"
        fill="#ecf4ff"
        stroke={OUTLINE}
        strokeWidth="3"
      />
      <path d="M147 160h33" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <path d="M147 170h24" stroke={accent} strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function SkillMascot({ accent, soft }: Palette) {
  return (
    <>
      <SceneBase soft={soft} />

      <g className="mascot-anim-float" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M72 151h66l-6 24-58-6z" fill={PAPER} />
        <path d="M82 162h33" />
        <path d="M82 171h24" />
      </g>

      <g className="mascot-anim-wiggle" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="238" y="140" width="44" height="18" rx="8" fill="#f3fff8" />
        <path d="M245 149h20" />
        <path d="M266 149h8" />
        <path d="M240 159c12 8 28 8 40 0" fill="none" stroke={accent} />
      </g>

      <g className="mascot-anim-bob" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M134 182l-11 14" />
        <path d="M208 182l10 12" />

        <rect x="136" y="127" width="76" height="56" rx="24" fill={PAPER} />
        <circle cx="174" cy="95" r="40" fill={SKIN} />

        <circle cx="160" cy="100" r="4" fill={OUTLINE} stroke="none" />
        <circle cx="184" cy="100" r="4" fill={OUTLINE} stroke="none" />
        <path d="M160 118c7-4 17-4 24 0" />
        <path d="M150 84c5-4 10-5 15-2" />
        <path d="M180 83c4-4 10-4 15 0" />

        <path d="M136 145c-20 2-38 3-53 7" />
        <path d="M212 145c16 3 31 4 39 6" />
      </g>

      <g stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="220" y="108" width="70" height="36" rx="11" fill={PAPER} />
        <path d="M232 122h46" />
        <path d="M232 132h31" />
        <path d="M290 122l8 14" />
      </g>

      <path d="M260 74q8-10 18 0" stroke={accent} strokeWidth="3" fill="none" className="mascot-anim-wiggle" />
      <path d="M284 74q8-10 18 0" stroke={accent} strokeWidth="3" fill="none" className="mascot-anim-wiggle" />
    </>
  );
}

function DependencyMascot({ accent, soft }: Palette) {
  return (
    <>
      <SceneBase soft={soft} />

      <g className="mascot-anim-wiggle" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="279" cy="108" r="26" fill={PAPER} />
        <circle cx="279" cy="108" r="16" fill={accent} opacity="0.28" stroke="none" />
        <circle cx="273" cy="104" r="3" fill={OUTLINE} stroke="none" />
        <circle cx="285" cy="104" r="3" fill={OUTLINE} stroke="none" />
        <path d="M272 116c4 4 10 4 14 0" />
      </g>

      <g stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mascot-anim-float">
        <rect x="62" y="136" width="72" height="46" rx="10" fill={PAPER} />
        <path d="M78 157h40" />
        <path d="M78 168h28" />
        <path d="M108 130l8-12" />
      </g>

      <g className="mascot-anim-bob" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M134 181l-12 12" />
        <path d="M208 181l13 12" />

        <rect x="136" y="126" width="76" height="56" rx="24" fill={PAPER} />
        <circle cx="174" cy="94" r="40" fill={SKIN} />

        <circle cx="160" cy="98" r="4" fill={OUTLINE} stroke="none" />
        <circle cx="184" cy="100" r="4" fill={OUTLINE} stroke="none" />
        <path d="M160 117c8 5 18 4 24-2" />
        <path d="M150 84c6-4 11-4 15-1" />
        <path d="M179 84c5-4 11-4 15-1" />

        <path d="M136 145c-16-2-30-2-42-1" />
        <path d="M212 145c14-8 33-18 48-22" />
      </g>

      <path
        d="M221 141c18-10 32-17 45-21"
        stroke={accent}
        strokeWidth="3"
        strokeDasharray="5 6"
        fill="none"
      />
      <path d="M87 130c13-7 23-8 35-4" stroke={accent} strokeWidth="3" fill="none" />
    </>
  );
}

function FutureMascot({ accent, soft }: Palette) {
  return (
    <>
      <SceneBase soft={soft} />

      <g stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mascot-anim-float">
        <path d="M84 176v-64" />
        <path d="M84 116h36l-16-12 16-12H84" fill={PAPER} />
        <path d="M84 136h42l-18 14 18 14H84" fill={PAPER} />
      </g>

      <g className="mascot-anim-wiggle" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="278" cy="150" r="22" fill={PAPER} />
        <path d="M278 150l9-8" stroke={accent} />
        <circle cx="278" cy="150" r="3" fill={OUTLINE} stroke="none" />
      </g>

      <g className="mascot-anim-bob" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M133 181l-13 12" />
        <path d="M209 181l13 12" />

        <rect x="136" y="126" width="76" height="56" rx="24" fill={PAPER} />
        <circle cx="174" cy="94" r="40" fill={SKIN} />

        <circle cx="160" cy="99" r="4" fill={OUTLINE} stroke="none" />
        <circle cx="184" cy="99" r="4" fill={OUTLINE} stroke="none" />
        <path d="M160 118c6 3 15 3 24-2" />
        <path d="M150 84c5-5 10-6 15-3" />
        <path d="M179 82c5-5 11-5 15-1" />

        <path d="M136 145c-12 0-25 2-34 5" />
        <path d="M212 145c12 1 26 2 38 2" />
      </g>

      <g stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="236" y="94" width="66" height="40" rx="11" fill={PAPER} />
        <path d="M249 108h40" />
        <path d="M249 119h28" />
        <path d="M299 101l8-8" stroke={accent} />
      </g>
    </>
  );
}

function BalancedMascot({ accent, soft }: Palette) {
  return (
    <>
      <SceneBase soft={soft} />

      <g stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mascot-anim-float">
        <rect x="66" y="140" width="68" height="42" rx="10" fill={PAPER} />
        <path d="M80 158h38" />
        <path d="M80 168h28" />
        <path d="M120 148l8 8" stroke={accent} />
      </g>

      <g stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mascot-anim-wiggle">
        <circle cx="276" cy="95" r="18" fill={PAPER} />
        <path d="M267 95l6 6 11-13" stroke={accent} />
      </g>

      <g className="mascot-anim-bob" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="174" cy="175" rx="42" ry="14" fill="#f4fbf9" />
        <rect x="136" y="128" width="76" height="50" rx="22" fill={PAPER} />
        <circle cx="174" cy="95" r="40" fill={SKIN} />

        <circle cx="160" cy="99" r="4" fill={OUTLINE} stroke="none" />
        <circle cx="184" cy="99" r="4" fill={OUTLINE} stroke="none" />
        <path d="M159 116c8 7 19 7 27 0" />

        <path d="M150 84c5-4 10-5 15-2" />
        <path d="M180 84c5-4 10-4 14-1" />
        <path d="M139 142c-8 0-16 2-22 6" />
        <path d="M210 142c8 1 16 3 22 7" />
      </g>

      <g stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="230" y="146" width="60" height="34" rx="10" fill={PAPER} />
        <path d="M242 161h34" />
        <path d="M242 171h23" />
        <path d="M274 153l7 7" stroke={accent} />
      </g>
    </>
  );
}

function MascotScene({ type }: { type: ResultType }) {
  const meta = MASCOT_META[type];
  const palette: Palette = { accent: meta.accent, soft: meta.accentSoft };

  switch (type) {
    case "update":
      return <UpdateMascot {...palette} />;
    case "job":
      return <JobMascot {...palette} />;
    case "skill":
      return <SkillMascot {...palette} />;
    case "dependency":
      return <DependencyMascot {...palette} />;
    case "future":
      return <FutureMascot {...palette} />;
    case "balanced":
      return <BalancedMascot {...palette} />;
    default:
      return <BalancedMascot {...palette} />;
  }
}

export function MascotIllustration({ type, className }: MascotIllustrationProps) {
  const mascot = MASCOT_META[type];

  return (
    <svg
      viewBox="0 0 360 240"
      role="img"
      aria-label={mascot.alt}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <MascotScene type={type} />
    </svg>
  );
}
