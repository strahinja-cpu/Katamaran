/**
 * The vessel, seen from directly above. Two hulls, a bridge deck, no mast.
 * It is an illustration of the idea of a motor catamaran, not of a confirmed boat.
 * Bow points up. viewBox 200 x 400.
 */
export function Catamaran({ id, className }: { id: string; className?: string }) {
  const u = (name: string) => `url(#${id}-${name})`;
  const hull =
    "M37 6C49 34 61 74 63 128L63 372C63 384 56 391 44 391L30 391C18 391 12 384 12 372L12 128C13 74 25 34 37 6Z";
  return (
    <svg
      className={className}
      viewBox="0 0 200 400"
      aria-hidden="true"
      focusable="false"
      data-vessel=""
    >
      <defs>
        <linearGradient id={`${id}-hull`} x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#f3f1e8" />
          <stop offset="1" stopColor="#bcc6c6" />
        </linearGradient>
        <linearGradient id={`${id}-roof`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe2dc" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d6676" />
          <stop offset=".45" stopColor="#12303f" />
          <stop offset="1" stopColor="#0a2233" />
        </linearGradient>
        <linearGradient id={`${id}-teak`} x1="0" x2="1">
          <stop offset="0" stopColor="#d5ab77" />
          <stop offset="1" stopColor="#b98a57" />
        </linearGradient>
        <pattern id={`${id}-plank`} width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 0V5" stroke="#7d5732" strokeWidth=".7" opacity=".5" />
        </pattern>
        <pattern id={`${id}-net`} width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0L4 4M4 0L0 4" stroke="#e9eee9" strokeWidth=".55" opacity=".8" />
        </pattern>
      </defs>

      {/* foredeck net and crossbeam: open water shows between the hulls */}
      <rect x="58" y="88" width="84" height="46" fill="#0d3545" opacity=".42" />
      <rect x="58" y="88" width="84" height="46" fill={u("net")} />
      <rect x="54" y="82" width="92" height="8" rx="3" fill="#eceae0" />
      <rect x="54" y="87" width="92" height="3" rx="1.5" fill="#aeb9ba" />

      {/* hulls */}
      <path d={hull} fill={u("hull")} />
      <path d={hull} fill={u("hull")} transform="translate(200 0) scale(-1 1)" />
      <path
        d="M37 6C27 38 16 78 15.5 128V372"
        fill="none"
        stroke="#0d3545"
        strokeOpacity=".3"
        strokeWidth="1.4"
      />
      <path
        d="M163 6C173 38 184 78 184.5 128V372"
        fill="none"
        stroke="#0d3545"
        strokeOpacity=".45"
        strokeWidth="1.8"
      />
      <path d="M37 24C31 48 24 84 23 126H53C52 84 43 48 37 24Z" fill="#e6e3d5" />
      <path d="M163 24C157 48 148 84 147 126H177C176 84 169 48 163 24Z" fill="#dcdacc" />
      <rect x="31" y="70" width="12" height="16" rx="3" fill={u("glass")} />
      <rect x="157" y="70" width="12" height="16" rx="3" fill={u("glass")} />
      <circle cx="37" cy="45" r="2.2" fill="#8f9c9d" />
      <circle cx="163" cy="45" r="2.2" fill="#8f9c9d" />

      {/* side decks */}
      <rect x="17" y="128" width="17" height="222" fill={u("teak")} />
      <rect x="17" y="128" width="17" height="222" fill={u("plank")} />
      <rect x="166" y="128" width="17" height="222" fill={u("teak")} />
      <rect x="166" y="128" width="17" height="222" fill={u("plank")} />

      {/* foredeck lounge */}
      <path d="M44 126H156V166H44Z" fill="#efece1" />
      <rect x="54" y="131" width="28" height="22" rx="5" fill="#12344a" />
      <rect x="86" y="131" width="28" height="22" rx="5" fill="#12344a" />
      <rect x="118" y="131" width="28" height="22" rx="5" fill="#12344a" />
      <rect x="54" y="131" width="28" height="6" rx="3" fill="#f7f4ea" />
      <rect x="86" y="131" width="28" height="6" rx="3" fill="#f7f4ea" />
      <rect x="118" y="131" width="28" height="6" rx="3" fill="#f7f4ea" />

      {/* cockpit aft */}
      <rect x="40" y="306" width="120" height="50" fill={u("teak")} />
      <rect x="40" y="306" width="120" height="50" fill={u("plank")} />
      <path d="M50 346H150V354H50Z" fill="#12344a" />
      <rect x="78" y="324" width="44" height="15" rx="3" fill="#8b5f38" />
      <rect x="80" y="325" width="40" height="5" rx="2" fill="#b98a57" />
      <path d="M20 358H55V384H22Z" fill={u("teak")} />
      <path d="M145 358H180L178 384H145Z" fill={u("teak")} />
      <path d="M18 366H56M18 375H56M144 366H182M144 375H182" stroke="#fbf8ee" strokeWidth="1.6" />

      {/* saloon: windscreen, side glass, coachroof */}
      <path
        d="M46 176C52 160 70 153 100 153C130 153 148 160 154 176L160 296C160 306 155 312 146 312H54C45 312 40 306 40 296Z"
        fill={u("glass")}
      />
      <path
        d="M52 180C58 168 74 163 100 163C126 163 142 168 148 180L152 292C152 300 148 304 141 304H59C52 304 48 300 48 292Z"
        fill={u("roof")}
      />
      <path
        d="M152 292C152 300 148 304 141 304H59C52 304 48 300 48 292"
        fill="none"
        stroke="#8ea0a3"
        strokeWidth="2"
      />

      {/* flybridge: seats forward, hardtop with panels */}
      <path d="M62 190C70 182 84 180 100 180C116 180 130 182 138 190V206H62Z" fill="#d9d6c8" />
      <rect x="70" y="190" width="24" height="12" rx="4" fill="#12344a" />
      <rect x="106" y="190" width="24" height="12" rx="4" fill="#12344a" />
      <rect x="60" y="209" width="84" height="76" rx="8" fill="#0a2233" opacity=".28" />
      <rect x="57" y="205" width="86" height="76" rx="8" fill="#fdfcf6" />
      <rect x="64" y="212" width="72" height="62" rx="3" fill="#173f57" />
      <path
        d="M64 227.500H136M64 243H136M64 258.500H136M82 212V274M100 212V274M118 212V274"
        stroke="#5f8ea0"
        strokeWidth="1.1"
      />
      <path d="M64 212L100 212L64 262Z" fill="#ffffff" opacity=".13" />
      <circle cx="100" cy="293" r="4.5" fill="#fdfcf6" stroke="#9caaac" strokeWidth="1" />
    </svg>
  );
}
