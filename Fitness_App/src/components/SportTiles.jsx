import { sportTone, sportIcon } from '../utils/constants'
import SportIcon from './SportIcon'

// sport filter grid
export default function SportTiles({ sports, counts, total, selected, onSelect }) {
  // Only sports that have upcoming events (plus the one selected), busiest first, so a long
  // sports list doesn't bury the page
  const withEvents = sports
    .map((s) => ({ ...s, count: counts[s.id] || 0 }))
    .filter((s) => s.count > 0 || String(s.id) === String(selected))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
  const tiles = [{ id: '', name: 'All sports', count: total }, ...withEvents]

  return (
    <div className="tiles">
      {tiles.map((t) => {
        const tone = t.id ? sportTone(t.name) : '#16181d'
        return (
          <button
            key={t.id || 'all'}
            className={`tile ${String(selected) === String(t.id) ? 'active' : ''}`}
            onClick={() => onSelect(t.id)}
          >
            <span className="tile-art" style={{ background: tone }}>{t.id ? sportIcon(t.name) : <SportIcon icon="medal" />}</span>
            <strong>{t.name}</strong>
            <small>{t.count} event{t.count === 1 ? '' : 's'}</small>
          </button>
        )
      })}
    </div>
  )
}
