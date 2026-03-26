import { useContext } from 'react'
import { GuestContext } from '../context/GuestContext'
import { ThemeContext } from '../context/ThemeContext'

export default function BookingForm() {
  // 1. Read name, setName, roomType, setRoomType from GuestContext

  // 2. Read theme from ThemeContext

  return (
    <div className="panel-light"> {/* replace with dynamic class using theme */}
      <h1>Book Your Stay</h1>

      {/* 3. Controlled input for guest name */}
      <div>
        <label>Guest Name</label>
        <input placeholder="Enter your name" />
      </div>

      {/* 4. Controlled select for room type: standard, deluxe, suite */}
      <div>
        <label>Room Type</label>
        <select>
          <option value="standard">Standard</option>
          <option value="deluxe">Deluxe</option>
          <option value="suite">Suite</option>
        </select>
      </div>

      {/* 5. Reset button — clears name and sets roomType back to 'standard' */}
      <button>Reset</button>
    </div>
  )
}
