export default function HeroIllustration() {
  return (
    <div className="hidden lg:flex items-center justify-center">
      <div className="relative w-full max-w-md">
        <svg viewBox="0 0 400 400" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="180" fill="url(#glow)" />
          <line x1="120" y1="140" x2="280" y2="140" stroke="url(#line-grad)" strokeWidth="1.5" />
          <line x1="120" y1="140" x2="200" y2="280" stroke="url(#line-grad)" strokeWidth="1.5" />
          <line x1="280" y1="140" x2="200" y2="280" stroke="url(#line-grad)" strokeWidth="1.5" />
          <line x1="200" y1="80" x2="120" y2="140" stroke="url(#line-grad)" strokeWidth="1.5" />
          <line x1="200" y1="80" x2="280" y2="140" stroke="url(#line-grad)" strokeWidth="1.5" />
          <line x1="80" y1="220" x2="120" y2="140" stroke="url(#line-grad)" strokeWidth="1.5" />
          <line x1="80" y1="220" x2="200" y2="280" stroke="url(#line-grad)" strokeWidth="1.5" />
          <line x1="320" y1="220" x2="280" y2="140" stroke="url(#line-grad)" strokeWidth="1.5" />
          <line x1="320" y1="220" x2="200" y2="280" stroke="url(#line-grad)" strokeWidth="1.5" />
          <circle cx="200" cy="80" r="16" fill="#4F46E5" opacity="0.9" />
          <circle cx="120" cy="140" r="14" fill="#4F46E5" opacity="0.7" />
          <circle cx="280" cy="140" r="14" fill="#4F46E5" opacity="0.7" />
          <circle cx="200" cy="280" r="18" fill="#4F46E5" opacity="0.9" />
          <circle cx="80" cy="220" r="10" fill="#818CF8" opacity="0.6" />
          <circle cx="320" cy="220" r="10" fill="#818CF8" opacity="0.6" />
          <circle cx="200" cy="80" r="6" fill="white" />
          <circle cx="120" cy="140" r="5" fill="white" />
          <circle cx="280" cy="140" r="5" fill="white" />
          <circle cx="200" cy="280" r="7" fill="white" />
          <rect x="175" y="168" width="50" height="40" rx="6" fill="none" stroke="#4F46E5" strokeWidth="2" opacity="0.5" />
          <line x1="175" y1="178" x2="225" y2="178" stroke="#4F46E5" strokeWidth="2" opacity="0.5" />
          <circle cx="150" cy="100" r="3" fill="#10B981" opacity="0.5">
            <animate attributeName="cy" values="100;90;100" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="260" cy="200" r="2.5" fill="#10B981" opacity="0.4">
            <animate attributeName="cy" values="200;190;200" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="170" cy="250" r="2" fill="#818CF8" opacity="0.5">
            <animate attributeName="cy" values="250;242;250" dur="3.5s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    </div>
  )
}
