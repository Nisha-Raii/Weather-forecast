// Lightweight inline SVG weather icons — no external icon library needed.

function Sun({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="10" fill="#FBBF24" />
      <g stroke="#FBBF24" strokeWidth="3" strokeLinecap="round">
        <line x1="24" y1="2" x2="24" y2="8" />
        <line x1="24" y1="40" x2="24" y2="46" />
        <line x1="2" y1="24" x2="8" y2="24" />
        <line x1="40" y1="24" x2="46" y2="24" />
        <line x1="8.5" y1="8.5" x2="12.5" y2="12.5" />
        <line x1="35.5" y1="35.5" x2="39.5" y2="39.5" />
        <line x1="8.5" y1="39.5" x2="12.5" y2="35.5" />
        <line x1="35.5" y1="12.5" x2="39.5" y2="8.5" />
      </g>
    </svg>
  )
}

function Cloud({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <path
        d="M35 32H15a8 8 0 0 1-1-15.94A11 11 0 0 1 35 19.1 7.5 7.5 0 0 1 35 32Z"
        fill="#93C5FD"
      />
    </svg>
  )
}

function CloudSun({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <circle cx="17" cy="16" r="7" fill="#FBBF24" />
      <path
        d="M36 34H18a7.5 7.5 0 0 1-1-14.93A10.5 10.5 0 0 1 35 20.7 6.5 6.5 0 0 1 36 34Z"
        fill="#93C5FD"
      />
    </svg>
  )
}

function Rain({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <path
        d="M35 26H15a8 8 0 0 1-1-15.94A11 11 0 0 1 35 13.1 7.5 7.5 0 0 1 35 26Z"
        fill="#93C5FD"
      />
      <g stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round">
        <line x1="16" y1="32" x2="14" y2="40" />
        <line x1="24" y1="32" x2="22" y2="40" />
        <line x1="32" y1="32" x2="30" y2="40" />
      </g>
    </svg>
  )
}

function Moon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <path
        d="M31 6a18 18 0 1 0 11 24 14 14 0 0 1-11-24Z"
        fill="#64748B"
      />
    </svg>
  )
}

function Fog({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <g stroke="#93C5FD" strokeWidth="3" strokeLinecap="round">
        <line x1="12" y1="18" x2="36" y2="18" />
        <line x1="10" y1="26" x2="38" y2="26" />
        <line x1="14" y1="34" x2="34" y2="34" />
      </g>
    </svg>
  )
}

function Snow({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <path d="M35 26H15a8 8 0 0 1-1-15.94A11 11 0 0 1 35 13.1 7.5 7.5 0 0 1 35 26Z" fill="#93C5FD" />
      <g fill="#38BDF8">
        <circle cx="14" cy="34" r="2" />
        <circle cx="20" cy="38" r="2" />
        <circle cx="26" cy="33" r="2" />
        <circle cx="32" cy="37" r="2" />
      </g>
    </svg>
  )
}

function Storm({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <path d="M35 24H15a8 8 0 0 1-1-15.94A11 11 0 0 1 35 11.1 7.5 7.5 0 0 1 35 24Z" fill="#64748B" />
      <path d="M22 28l-4 10h6l-2 10 8-12h-6l4-8H22Z" fill="#FBBF24" />
    </svg>
  )
}

const ICONS = {
  sun: Sun,
  cloud: Cloud,
  'cloud-sun': CloudSun,
  rain: Rain,
  moon: Moon,
  fog: Fog,
  snow: Snow,
  storm: Storm,
}

export default function WeatherIcon({ name, size = 28 }) {
  const Icon = ICONS[name] || Sun
  return <Icon size={size} />
}
