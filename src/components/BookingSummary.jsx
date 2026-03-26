import { useContext } from 'react'
import { GuestContext } from '../context/GuestContext'
import { ThemeContext } from '../context/ThemeContext'

export default function BookingSummary() {
  // 1. Read name and roomType from GuestContext

  // 2. Read theme from ThemeContext

  return (
    <div className="panel-light"> {/* replace with dynamic class using theme */}
      <h1>Your Booking</h1>
      {/* 3. Display guest name — show 'No name provided' if empty */}
      {/* 4. Display room type */}
    </div>
  )
}
