import type { ReactNode } from 'react'
import type { SceneName } from '@neatnest/lib/looks'

const SCENES: Record<SceneName, ReactNode> = {
  house: (
    <>
      <path d="M134 40V20H148V52Z" fill="var(--hue-deep)" />
      <path d="M62 62H164V120H62Z" fill="var(--hue-lite)" />
      <path d="M50 66L113 18L176 66Z" fill="var(--hue-deep)" />
      <path d="M104 120V88A9 9 0 0 1 113 79H117A9 9 0 0 1 126 88V120Z" fill="var(--hue-stem)" />
      <circle cx="120" cy="101" r="2.5" fill="var(--hue-deep)" />
      <rect x="72" y="80" width="22" height="20" rx="3" fill="var(--hue-stem)" />
      <path d="M83 80V100M72 90H94" stroke="var(--hue-lite)" strokeWidth="2.5" />
      <rect x="136" y="80" width="20" height="20" rx="3" fill="var(--hue-stem)" />
      <path d="M146 80V100M136 90H156" stroke="var(--hue-lite)" strokeWidth="2.5" />
      <path
        d="M32 120V92"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      <circle cx="32" cy="80" r="19" fill="var(--hue-stem)" />
    </>
  ),
  kitchen: (
    <>
      <path
        d="M22 14H168"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path
        d="M44 14V44M70 14V38"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.5"
      />
      <ellipse cx="44" cy="51" rx="8" ry="10" fill="var(--hue-deep)" />
      <path d="M60 38H80V46A10 10 0 0 1 60 46Z" fill="var(--hue-deep)" />
      <rect x="14" y="98" width="226" height="22" fill="var(--hue-stem)" />
      <rect x="14" y="94" width="226" height="6" fill="var(--hue-lite)" />
      <rect x="98" y="58" width="62" height="36" rx="6" fill="var(--hue-deep)" />
      <path d="M98 64H160V72H98Z" fill="var(--hue-stem)" />
      <path
        d="M86 70H98M160 70H172"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="6"
      />
      <path d="M96 56A33 15 0 0 1 162 56Z" fill="var(--hue-lite)" />
      <circle cx="129" cy="38" r="5" fill="var(--hue-deep)" />
      <path d="M30 94V74H58V94Z" fill="var(--hue-lite)" />
      <path
        d="M58 78H63A6 6 0 0 1 63 90H58"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path d="M110 88H148" stroke="var(--hue-stem)" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  bedroom: (
    <>
      <rect x="74" y="34" width="106" height="86" rx="12" fill="var(--hue-deep)" />
      <rect x="84" y="56" width="42" height="28" rx="9" fill="var(--hue-lite)" />
      <rect x="132" y="56" width="42" height="28" rx="9" fill="var(--hue-lite)" />
      <path d="M70 88A10 10 0 0 1 80 78H180V120H70Z" fill="var(--hue-stem)" />
      <path d="M70 88A10 10 0 0 1 80 78H180V92H70Z" fill="var(--hue-lite)" />
      <path
        d="M104 120V98M142 120V98"
        stroke="var(--hue-deep)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <rect x="20" y="86" width="40" height="34" rx="4" fill="var(--hue-deep)" />
      <path d="M28 102H52" stroke="var(--hue-stem)" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M40 86V60"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path d="M30 38H50L58 62H22Z" fill="var(--hue-lite)" />
    </>
  ),
  laundry: (
    <>
      <rect x="92" y="24" width="78" height="96" rx="8" fill="var(--hue-lite)" />
      <path d="M92 32A8 8 0 0 1 100 24H162A8 8 0 0 1 170 32V44H92Z" fill="var(--hue-deep)" />
      <circle cx="156" cy="34" r="4.5" fill="var(--hue-lite)" />
      <rect x="100" y="31" width="26" height="6" rx="3" fill="var(--hue-stem)" />
      <circle cx="131" cy="81" r="28" fill="var(--hue-deep)" />
      <circle cx="131" cy="81" r="21" fill="var(--hue)" />
      <path
        d="M110.5 84C117 78 123 90 131 84S145 78 151.5 84A21 21 0 0 1 110.5 84Z"
        fill="var(--hue-stem)"
      />
      <path d="M14 84H76L69 120H21Z" fill="var(--hue-deep)" />
      <path d="M19 84C17 66 34 62 40 72C46 58 72 62 71 84Z" fill="var(--hue-lite)" />
      <path
        d="M33 94V110M45 94V110M57 94V110"
        stroke="var(--hue-stem)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </>
  ),
  office: (
    <>
      <rect x="66" y="24" width="82" height="52" rx="6" fill="var(--hue-deep)" />
      <rect x="72" y="30" width="70" height="40" rx="2" fill="var(--hue-lite)" />
      <path
        d="M80 42H110M80 52H124M80 61H102"
        stroke="var(--hue-stem)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M100 76H114V86H100Z" fill="var(--hue-deep)" />
      <path d="M90 84H124V89H90Z" fill="var(--hue-deep)" />
      <rect x="4" y="88" width="176" height="9" rx="2" fill="var(--hue-stem)" />
      <path
        d="M18 97V120M166 97V120"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="7"
      />
      <path
        d="M24 88L20 56L38 34"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path d="M34 24L56 38L40 50Z" fill="var(--hue-lite)" />
      <path d="M14 84H36V88H14Z" fill="var(--hue-deep)" />
      <path d="M152 72H168V88H152Z" fill="var(--hue-lite)" />
      <path
        d="M168 75H171A4.5 4.5 0 0 1 171 84H168"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </>
  ),
  shelf: (
    <>
      <path
        d="M30 12V120M170 12V120"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="6"
      />
      <rect x="26" y="58" width="148" height="7" fill="var(--hue-deep)" />
      <rect x="26" y="110" width="148" height="7" fill="var(--hue-deep)" />
      <rect x="44" y="26" width="46" height="32" rx="3" fill="var(--hue-lite)" />
      <path d="M44 36H90" stroke="var(--hue-stem)" strokeWidth="5" />
      <path d="M108 20H118V58H108ZM132 26H142V58H132Z" fill="var(--hue-stem)" />
      <path d="M120 24H130V58H120Z" fill="var(--hue-lite)" />
      <rect x="44" y="78" width="34" height="32" rx="3" fill="var(--hue-stem)" />
      <rect x="92" y="70" width="58" height="40" rx="3" fill="var(--hue-lite)" />
      <path d="M92 82H150" stroke="var(--hue-stem)" strokeWidth="5" />
    </>
  ),
  living: (
    <>
      <rect x="92" y="16" width="46" height="30" rx="3" fill="var(--hue-deep)" />
      <rect x="97" y="21" width="36" height="20" rx="1" fill="var(--hue-lite)" />
      <path d="M99 39L109 29L116 35L122 30L131 39Z" fill="var(--hue-stem)" />
      <path
        d="M28 54V118M17 118H39"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      <path d="M19 26H37L46 54H10Z" fill="var(--hue-lite)" />
      <path
        d="M66 110V120M164 110V120"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="6"
      />
      <rect x="60" y="58" width="110" height="46" rx="12" fill="var(--hue-deep)" />
      <rect x="74" y="66" width="38" height="28" rx="7" fill="var(--hue-lite)" />
      <rect x="118" y="66" width="38" height="28" rx="7" fill="var(--hue-lite)" />
      <rect x="62" y="90" width="106" height="20" rx="5" fill="var(--hue-stem)" />
      <rect x="52" y="76" width="18" height="36" rx="8" fill="var(--hue-deep)" />
      <rect x="160" y="76" width="18" height="36" rx="8" fill="var(--hue-deep)" />
    </>
  ),
  bath: (
    <>
      <path
        d="M158 70V28A13 13 0 0 0 132 28V32"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      <path d="M122 32H142L147 42H117Z" fill="var(--hue-deep)" />
      <path
        d="M124 49V55M132 51V59M140 49V55"
        stroke="var(--hue-lite)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="58" cy="62" r="11" fill="var(--hue-lite)" />
      <circle cx="76" cy="58" r="15" fill="var(--hue-lite)" />
      <circle cx="95" cy="63" r="10" fill="var(--hue-lite)" />
      <circle cx="46" cy="42" r="5" fill="var(--hue-stem)" />
      <circle cx="62" cy="32" r="3.5" fill="var(--hue-stem)" />
      <path
        d="M54 108V120M146 108V120"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="7"
      />
      <path
        d="M28 72H172V82C172 99 161 110 146 110H54C39 110 28 99 28 82Z"
        fill="var(--hue-stem)"
      />
      <rect x="20" y="66" width="158" height="10" rx="5" fill="var(--hue-deep)" />
    </>
  ),
  garage: (
    <>
      <rect x="28" y="12" width="132" height="54" rx="5" fill="var(--hue-lite)" />
      <path
        d="M50 30V56"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="6"
      />
      <path d="M38 20H60V31H38Z" fill="var(--hue-deep)" />
      <path
        d="M86 34V56"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="6"
      />
      <path
        d="M78 20V26A8 8 0 0 0 94 26V20"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      <path d="M110 24H124V36H110Z" fill="var(--hue-deep)" />
      <path d="M124 24L150 50V58L124 36Z" fill="var(--hue-stem)" />
      <rect x="14" y="86" width="162" height="10" rx="2" fill="var(--hue-stem)" />
      <path
        d="M28 96V120M162 96V120"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="7"
      />
      <path
        d="M104 72V66A5 5 0 0 1 109 61H129A5 5 0 0 1 134 66V72"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <rect x="88" y="70" width="62" height="16" rx="3" fill="var(--hue-deep)" />
      <path d="M114 76H124" stroke="var(--hue-lite)" strokeWidth="4" strokeLinecap="round" />
      <rect x="40" y="72" width="26" height="14" rx="2" fill="var(--hue-lite)" />
    </>
  ),
  garden: (
    <>
      <path
        d="M44 92V50"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path d="M44 62C26 62 20 50 20 38C36 38 44 48 44 62Z" fill="var(--hue-lite)" />
      <path d="M44 54C44 38 52 28 68 28C68 44 60 54 44 54Z" fill="var(--hue-stem)" />
      <path d="M44 82C32 82 26 74 26 66C38 66 44 72 44 82Z" fill="var(--hue-stem)" />
      <path d="M24 90H64L58 120H30Z" fill="var(--hue-deep)" />
      <path d="M22 86H66V95H22Z" fill="var(--hue-lite)" />
      <path
        d="M100 78A18 18 0 0 1 136 78"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      <path
        d="M142 92L164 68"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="7"
      />
      <path
        d="M156 60L173 75"
        fill="none"
        stroke="var(--hue-deep)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      <path d="M94 78H142L146 120H90Z" fill="var(--hue-lite)" />
      <path d="M93 92H143L144 102H92Z" fill="var(--hue-stem)" />
    </>
  ),
}

export function Scene({ name, className }: { name: SceneName; className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 120"
      className={`pointer-events-none absolute bottom-0 h-auto overflow-visible ${className}`}
    >
      {SCENES[name]}
    </svg>
  )
}
