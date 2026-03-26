import { useState } from 'react'

// 🐛 Profiler Challenge
// This component is intentionally slow.
//
// Tasks:
//   a) Run the app and open the React DevTools Profiler
//   b) Record a session while clicking the filter buttons
//   c) Identify which component is slow and why
//   d) Fix the slow filtering using useMemo

const allRooms = [
  { id: 1, type: 'standard', name: 'Garden View', price: 120 },
  { id: 2, type: 'deluxe', name: 'City View', price: 200 },
  { id: 3, type: 'suite', name: 'Penthouse', price: 450 },
  { id: 4, type: 'standard', name: 'Courtyard', price: 110 },
  { id: 5, type: 'deluxe', name: 'Pool View', price: 220 },
  { id: 6, type: 'suite', name: 'Honeymoon Suite', price: 500 },
]

function sleep(ms) {
  const start = Date.now()
  while (Date.now() - start < ms) {}
}

export default function RoomList() {
  const [filter, setFilter] = useState('all')

  // 🐛 This filtering is slow — profile it and fix it with useMemo
  const filtered = (() => {
    sleep(2000)
    return filter === 'all' ? allRooms : allRooms.filter(r => r.type === filter)
  })()

  return (
    <div className="panel-light">
      <h1>Available Rooms</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('standard')}>Standard</button>
        <button onClick={() => setFilter('deluxe')}>Deluxe</button>
        <button onClick={() => setFilter('suite')}>Suite</button>
      </div>
      {filtered.map(room => (
        <div key={room.id} className="movie-row">
          <span>{room.name}</span>
          <span style={{ textTransform: 'capitalize' }}>{room.type}</span>
          <span>${room.price}/night</span>
        </div>
      ))}
    </div>
  )
}
