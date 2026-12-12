import { useState } from 'react'
import Dashboard from './assets/components/Dashboard.jsx'
import Navbar from './assets/components/Navbar.jsx'

export default function App() {
  const [visits, setVisits] = useState(0)
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Dashboard visits={visits} setVisits={setVisits} />
    </div>
  )
}
