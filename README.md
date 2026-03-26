# Assignment – Lesson 8: React Best Practices & Debugging
## The Grand Stay — Hotel Booking App

---

## Overview

In this assignment you will build a hotel booking app using `useContext` for shared global state and the React DevTools Profiler to find and fix a performance bug.

---

## Getting Started

1. Open the project folder in VS Code.

2. Install dependencies:
```bash
npm install
```

3. Start the dev server:
```bash
npm run dev
```

---

## ⚠️ The app will not work when you first run it.

This is expected. The context files are empty and the components are missing their wiring. As you complete each task, the app will gradually come together.

Work through the files in this order:

1. `src/context/ThemeContext.jsx`
2. `src/context/GuestContext.jsx`
3. `src/App.jsx`
4. `src/components/NavBar.jsx`
5. `src/components/BookingForm.jsx`
6. `src/components/BookingSummary.jsx`
7. `src/components/RoomList.jsx` — Profiler challenge last

---

## File Structure

```
src/
  context/
    ThemeContext.jsx      — create and export ThemeContext
    GuestContext.jsx      — create and export GuestContext
  components/
    NavBar.jsx            — theme toggle + page navigation
    BookingForm.jsx       — controlled form, reads/writes GuestContext
    BookingSummary.jsx    — displays booking details from GuestContext
    RoomList.jsx          — filterable room list with a performance bug
  App.jsx                 — context providers + page switcher
  main.jsx                — entry point (do not edit)
  index.css               — copy from demo project (do not edit)
```

---

## Tasks

### Context
- Create `ThemeContext` and `GuestContext`
- Provide both contexts in `App.jsx` with the correct state values
- Consume the correct context in each component

### Features
- Theme toggle (light / dark) that applies globally across all pages
- Booking form with a controlled name input and room type select
- Reset button that clears the form back to defaults
- Booking summary page that reads and displays the guest's name and room type
- If no name has been entered, display `"No name provided"`

### Profiler Challenge
- Open the React DevTools Profiler
- Record a session while clicking the room filter buttons
- Identify the slow component and why it is slow
- Fix it using `useMemo`

---

## Definition of Done

- [ ] Theme toggle works and applies to all pages
- [ ] Guest name and room type are shared across Booking Form and Booking Summary via context — no props passed between them
- [ ] Reset button clears the form
- [ ] Booking Summary shows `"No name provided"` when name is empty
- [ ] Room list filters correctly and no longer freezes after the Profiler fix