export default function CircularLogo({ variant = 'dark', size = 48 }) {
  // The real logo has its own circular design with white/gold background.
  // On transparent (light) navbars we add a subtle shadow so it reads on dark backgrounds.
  const shadow = variant === 'light'
    ? '0 0 0 2px rgba(255,255,255,0.15), 0 2px 12px rgba(0,0,0,0.3)'
    : '0 2px 8px rgba(0,0,0,0.12)'

  return (
    <img
      src="/logo.png"
      alt="Madarsa-E-Arabiya Shahidul-Uloom"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        borderRadius: '50%',
        boxShadow: shadow,
        background: 'white',
        flexShrink: 0,
      }}
    />
  )
}
