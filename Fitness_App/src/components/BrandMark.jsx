// rally logo, three friends huddled together
export default function BrandMark({ size = '1.4em' }) {
  return (
    <svg width={size} height={size} viewBox="16 14 88 88" aria-hidden="true">
      <g fill="currentColor"><circle cx="38" cy="46" r="10" /><circle cx="60" cy="38" r="11" /><circle cx="82" cy="46" r="10" /></g>
      <path d="M22 86c2-14 10-22 18-22 6 0 10 3 13 6 2-3 4-5 7-5s5 2 7 5c3-3 7-6 13-6 8 0 16 8 18 22"
        fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
