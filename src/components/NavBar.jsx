import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

export default function NavBar({ page, setPage }) {
  // 1. Read theme and setTheme from ThemeContext

  return (
    <nav className="nav-light"> {/* replace with dynamic class using theme */}
      <h2>🏨 The Grand Stay</h2>
      <div>
        <button onClick={() => setPage('form')}>Book a Room</button>
        <button onClick={() => setPage('summary')}>My Booking</button>
        <button onClick={() => setPage('rooms')}>Available Rooms</button>
        {/* 2. Add a button to toggle between light and dark theme */}
      </div>
    </nav>
  )
}
