export function DarkBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="nexlevr-dark-backdrop pointer-events-none absolute inset-x-0 top-0 z-0 h-[900px] overflow-hidden"
    >
      {/* Top-left blood-red bulb spotlight */}
      <div className="nexlevr-bulb-glow absolute -left-32 -top-36 h-[540px] w-[700px] rounded-full" />

      {/* Secondary soft right edge crimson rim */}
      <div className="nexlevr-rim-glow absolute bottom-28 -right-28 h-[420px] w-[580px] rounded-full" />

      {/* Faint architectural vertical & horizontal grid lines */}
      <div className="nexlevr-dark-grid absolute inset-0" />

      {/* Animated silk waveform ribbons confined to hero section */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
        className="nexlevr-wave-left absolute bottom-20 left-0 h-[360px] w-full opacity-80"
      >
        <defs>
          <linearGradient id="crimsonWaveA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e11d2e" stopOpacity="0.48" />
            <stop offset="35%" stopColor="#8b0d1b" stopOpacity="0.16" />
            <stop offset="70%" stopColor="#52050d" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#e11d2e" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient id="crimsonWaveB" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff3b4f" stopOpacity="0.34" />
            <stop offset="45%" stopColor="#6b0814" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ff7a45" stopOpacity="0.3" />
          </linearGradient>
          <filter id="waveBlur" x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        <path
          d="M-80,310 C180,210 360,390 680,320 C980,255 1180,120 1520,230 L1520,440 L-80,440 Z"
          fill="url(#crimsonWaveA)"
          filter="url(#waveBlur)"
        />
        <path
          className="nexlevr-wave-ribbon"
          d="M-120,330 C160,180 420,410 760,310 C1060,220 1240,180 1540,260"
          fill="none"
          stroke="url(#crimsonWaveB)"
          strokeWidth="2.5"
        />
        <path
          className="nexlevr-wave-ribbon-slow"
          d="M-100,265 C220,360 480,210 820,335 C1100,420 1280,145 1540,190"
          fill="none"
          stroke="url(#crimsonWaveA)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
