import { eventIcon, sportColors } from '../utils/constants'

// soft event cover with a calendar date tile, used on cards and the event page
export default function Cover({ activity: a, size = 'md', children }) {
  const [c1, c2] = sportColors(a.sport?.name)
  const d = new Date(a.starts_at)
  return (
    <div className={`cover cover-${size}`} style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}>
      <span className="cover-art">{eventIcon(a)}</span>
      <div className="cover-date">
        <span>{d.toLocaleDateString('en-CA', { month: 'short' }).replace('.', '')}</span>
        <strong>{d.getDate()}</strong>
      </div>
      {children}
    </div>
  )
}
