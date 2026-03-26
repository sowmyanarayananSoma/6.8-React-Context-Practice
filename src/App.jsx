import { useState } from 'react'
import { ThemeContext } from './context/ThemeContext'
import { GuestContext } from './context/GuestContext'
import NavBar from './components/NavBar'
import BookingForm from './components/BookingForm'
import BookingSummary from './components/BookingSummary'
import RoomList from './components/RoomList'
import './index.css'

export default function App() {
  const [page, setPage] = useState('form')

  // 1. Create theme state — default to 'light'

  // 2. Create guest state — name defaults to '', roomType defaults to 'standard'

  return (
    // 3. Wrap everything in ThemeContext, then GuestContext
    //    Pass the correct values to each
    <div className="app-light"> {/* replace with dynamic class using theme */}
      <NavBar page={page} setPage={setPage} />
      {page === 'form' && <BookingForm />}
      {page === 'summary' && <BookingSummary />}
      {page === 'rooms' && <RoomList />}
    </div>
  )
}
