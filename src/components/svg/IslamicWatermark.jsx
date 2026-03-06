export default function IslamicWatermark({ className = '', opacity = 0.05 }) {
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      <defs>
        <pattern id="iw-pat" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
          <polygon
            points="25,2 28,19 44,8 33,21 50,25 33,29 44,42 28,31 25,48 22,31 6,42 17,29 0,25 17,21 6,8 22,19"
            fill="none" stroke="#16663E" strokeWidth="0.6"
          />
          <circle cx="25" cy="25" r="6" fill="none" stroke="#16663E" strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect width="200" height="200" fill="url(#iw-pat)" />
    </svg>
  )
}
