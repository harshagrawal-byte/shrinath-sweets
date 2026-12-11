/** Hero illustration: a brass thali with kachori, samosa, jalebi and chutney. Replace with a real photo when available. */
export default function Thali() {
  return (
    <svg className="thali" viewBox="0 0 400 400" role="img" aria-label="Illustration of a brass thali with kachori, samosa, jalebi and green chutney">
      <defs>
        <radialGradient id="brass" cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#F9D77A" />
          <stop offset=".6" stopColor="#D9A532" />
          <stop offset="1" stopColor="#A8761B" />
        </radialGradient>
        <radialGradient id="inner" cx="45%" cy="40%" r="60%">
          <stop offset="0" stopColor="#FBE3A0" />
          <stop offset="1" stopColor="#D6A13A" />
        </radialGradient>
        <radialGradient id="kach" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#F2C46B" />
          <stop offset="1" stopColor="#B86F1E" />
        </radialGradient>
        <linearGradient id="sam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F0C063" />
          <stop offset="1" stopColor="#BF7A24" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="208" r="180" fill="#000" opacity=".08" />
      <circle cx="200" cy="200" r="180" fill="url(#brass)" />
      <circle cx="200" cy="200" r="150" fill="url(#inner)" />
      <circle cx="200" cy="200" r="166" fill="none" stroke="#B7832A" strokeWidth="2" strokeDasharray="2 7" />

      {/* chutney katori */}
      <circle cx="268" cy="132" r="44" fill="#B7832A" />
      <circle cx="268" cy="130" r="38" fill="#3F6B3A" />
      <path d="M244 122c10-8 26-10 40-2" stroke="#6E9A55" strokeWidth="5" fill="none" strokeLinecap="round" />

      {/* kachori */}
      <g>
        <ellipse cx="140" cy="150" rx="52" ry="44" fill="url(#kach)" />
        {/* crimped rim and a crack in the crust */}
        <ellipse cx="140" cy="150" rx="44" ry="36" fill="none" stroke="#9C5A17" strokeWidth="3" strokeDasharray="5 6" opacity=".7" />
        <path d="M126 142l10 8-6 10 12 6" stroke="#9C5A17" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />
        <ellipse cx="124" cy="132" rx="14" ry="7" fill="#FBE3A0" opacity=".45" />
      </g>

      {/* samosas */}
      <g>
        <path d="M110 300 L160 210 L210 300 Z" fill="url(#sam)" stroke="#9C5A17" strokeWidth="3" strokeLinejoin="round" />
        <path d="M130 284 L160 232 L188 284" stroke="#D9963A" strokeWidth="3" fill="none" />
        <path d="M168 312 L208 234 L248 312 Z" fill="url(#sam)" stroke="#9C5A17" strokeWidth="3" strokeLinejoin="round" />
      </g>

      {/* jalebi */}
      <g fill="none" stroke="#E8871E" strokeWidth="9" strokeLinecap="round">
        <path d="M290 250c0-14 22-14 22 0s-30 20-34 0 24-34 44-16 6 46-26 46" />
        <path d="M262 300c0-10 16-10 16 0s-22 14-24 0 18-24 32-12" />
      </g>
      <g fill="none" stroke="#F4B81C" strokeWidth="3" strokeLinecap="round" opacity=".8">
        <path d="M290 250c0-14 22-14 22 0" />
        <path d="M262 300c0-10 16-10 16 0" />
      </g>

      {/* green chilli + leaf */}
      <path d="M90 230c20 10 40 4 52-8" stroke="#3F6B3A" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M230 80c10 10 30 12 40 0-10-10-30-10-40 0z" fill="#3F6B3A" />
    </svg>
  );
}
