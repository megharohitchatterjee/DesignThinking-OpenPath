/**
 * Editorial still-life composition for the hero: stacked books, an open
 * notebook, a bookmark and botanical stems in the OpenPath palette.
 */
export default function HeroArt() {
  return (
    <div className="relative mx-auto w-full max-w-lg" aria-hidden>
      <svg viewBox="0 0 480 480" fill="none" className="h-auto w-full drop-shadow-sm" role="presentation">
        {/* backdrop arch */}
        <path
          d="M240 24c108 0 196 88 196 196v236H44V220C44 112 132 24 240 24Z"
          fill="#E8EEE3"
        />
        <path
          d="M240 24c108 0 196 88 196 196v236H44V220C44 112 132 24 240 24Z"
          stroke="#172C35"
          strokeOpacity="0.08"
          strokeWidth="1.5"
        />

        {/* botanical stems */}
        <g stroke="#7F9470" strokeWidth="2" strokeLinecap="round">
          <path d="M398 300c6-52 2-104-14-152" />
          <path d="M394 226c14-10 22-26 24-44-18 2-32 12-38 28" fill="#A6B99A" strokeOpacity="0.6" />
          <path d="M398 274c16-8 26-24 30-42-18 0-32 10-40 26" fill="#A6B99A" strokeOpacity="0.6" />
          <path d="M396 178c10-12 14-28 12-44-14 8-22 22-22 38" fill="#A6B99A" strokeOpacity="0.6" />
          <path d="M120 336c-4-44 4-88 24-126" />
          <path d="M132 282c-16-8-26-24-28-42 18 2 30 12 36 28" fill="#D6A979" strokeOpacity="0.55" />
          <path d="M138 240c-12-12-16-30-12-46 14 10 20 26 18 42" fill="#D6A979" strokeOpacity="0.55" />
        </g>

        {/* stacked books */}
        <g>
          {/* bottom book */}
          <rect x="108" y="368" width="264" height="42" rx="10" fill="#172C35" />
          <rect x="108" y="368" width="264" height="42" rx="10" stroke="#0F1F27" strokeWidth="1" />
          <rect x="124" y="380" width="120" height="6" rx="3" fill="#A6B99A" />
          {/* middle book */}
          <rect x="126" y="328" width="228" height="40" rx="10" fill="#F5F3ED" stroke="#172C35" strokeOpacity="0.15" />
          <rect x="142" y="344" width="88" height="6" rx="3" fill="#D6A979" />
          {/* top book */}
          <rect x="142" y="290" width="196" height="38" rx="10" fill="#A6B99A" />
          <rect x="158" y="305" width="104" height="6" rx="3" fill="#172C35" fillOpacity="0.55" />
        </g>

        {/* upright book */}
        <g>
          <rect x="296" y="176" width="58" height="114" rx="8" fill="#D6A979" />
          <rect x="296" y="176" width="14" height="114" rx="7" fill="#B98953" />
          <rect x="318" y="200" width="26" height="5" rx="2.5" fill="#F5F3ED" fillOpacity="0.85" />
          <rect x="318" y="212" width="20" height="4" rx="2" fill="#F5F3ED" fillOpacity="0.6" />
        </g>

        {/* open notebook */}
        <g>
          <path d="M96 236l72-20 72 20v96l-72-18-72 18v-96Z" fill="#FFFFFF" stroke="#172C35" strokeOpacity="0.14" strokeWidth="1.5" />
          <path d="M168 216v98" stroke="#172C35" strokeOpacity="0.14" strokeWidth="1.5" />
          <g stroke="#A6B99A" strokeWidth="3.5" strokeLinecap="round">
            <path d="M110 246l40-11" />
            <path d="M110 262l44-12" />
            <path d="M182 252l42 12" />
          </g>
          <g stroke="#172C35" strokeOpacity="0.28" strokeWidth="2.5" strokeLinecap="round">
            <path d="M110 280l46-13" />
            <path d="M110 296l40-11" />
            <path d="M182 286l44 12" />
            <path d="M182 302l38 11" />
          </g>
          {/* saucer bookmark ribbon */}
          <path d="M160 196l8 22 8-22v-30h-16v30Z" fill="#D6A979" transform="translate(-32 12)" />
        </g>

        {/* floating bookmark card */}
        <g>
          <rect x="356" y="120" width="72" height="92" rx="10" fill="#FFFFFF" stroke="#172C35" strokeOpacity="0.12" />
          <path d="M376 120v26l10-8 10 8v-26h-20Z" fill="#172C35" />
          <rect x="372" y="162" width="40" height="5" rx="2.5" fill="#A6B99A" />
          <rect x="372" y="176" width="30" height="5" rx="2.5" fill="#D6A979" />
          <rect x="372" y="190" width="36" height="5" rx="2.5" fill="#172C35" fillOpacity="0.2" />
        </g>

        {/* botanical sprig, lower left */}
        <g stroke="#7F9470" strokeWidth="2" strokeLinecap="round">
          <path d="M84 420c-2-30 4-58 18-82" />
          <path d="M92 384c-12-6-20-18-22-32 13 2 22 10 26 22" fill="#A6B99A" strokeOpacity="0.6" />
          <path d="M96 356c-8-10-10-24-6-36 10 8 14 20 12 32" fill="#A6B99A" strokeOpacity="0.6" />
        </g>

        {/* small dot accents */}
        <circle cx="70" cy="140" r="5" fill="#D6A979" />
        <circle cx="420" cy="88" r="4" fill="#A6B99A" />
        <circle cx="440" cy="396" r="5" fill="#172C35" fillOpacity="0.15" />
      </svg>
    </div>
  );
}
