import { useState } from 'react'
import Dashboard from './assets/components/Dashboard.jsx'
import Navbar from './assets/components/Navbar.jsx'

export default function App() {
  const [increment, setIncrement] = useState(0)
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Dashboard increment={increment} setIncrement={setIncrement} />
    </div>
  )
}
