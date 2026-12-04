export default function CareerCar() {
  return (
    <svg viewBox="0 0 640 230" className="h-full w-full overflow-visible" aria-hidden="true" focusable="false">
      <ellipse cx="323" cy="218" rx="277" ry="8" fill="#070d19" opacity="0.45" />
      <path d="M45 167 56 127 190 105 253 55H384L448 104 575 123 604 152 593 181H552C552 117 456 117 456 181H202C202 117 106 117 106 181H53Z" fill="#fff1dc" stroke="#ffb2cd" strokeWidth="3" />
      <path d="m199 105 62-43h117l59 43Z" fill="#162c42" />
      <path d="M270 65h54v37H213Zm64 0h42l48 37h-90Z" fill="#254571" />
      <path d="m277 67-47 33m132-32 39 32" stroke="#89bcc8" opacity="0.5" strokeWidth="4" />
      <path d="M57 140h120m37 0h216l140-2M215 116v49h226l-10-51M66 164h31m114 0h236m115 0h26" fill="none" stroke="#d37d9c" strokeWidth="3" />
      <path d="M56 129h37v13H54Zm514 4h24l7 14h-31Z" fill="#ffb2cd" />
      <path d="M573 134h19l5 9h-24Z" fill="#fff1dc" />
      <path d="M37 113h135v9H39Zm361-4h27v8h-27Z" fill="#ffb2cd" />
      <path d="m72 148 19-1m134-26h22m174 0h14" stroke="#10172b" strokeWidth="4" strokeLinecap="round" />
      {[154, 504].map(cx => <g key={cx} className="career-wheel" style={{ transformOrigin: `${cx}px 181px` }}>
        <circle cx={cx} cy="181" r="40" fill="#080e18" stroke="#293a50" strokeWidth="4" />
        <circle cx={cx} cy="181" r="28" fill="#254571" stroke="#c4d3db" strokeWidth="3" />
        {Array.from({ length: 8 }, (_, index) => <path key={index} d={`M${cx - 3} 174 ${cx - 5} 156 ${cx + 5} 156 ${cx + 3} 174Z`} fill="#d4e5eb" transform={`rotate(${index * 45} ${cx} 181)`} />)}
        <circle cx={cx} cy="181" r="8" fill="#ffb2cd" stroke="#10172b" strokeWidth="2" />
        <path d={`M${cx - 10} 145h7`} stroke="#fff1dc" strokeWidth="3" />
      </g>)}
    </svg>
  )
}
