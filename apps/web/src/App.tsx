import { Navigate, Route, Routes } from 'react-router-dom'

type Role = 'staff' | 'homeowner' | 'trade'

function getRoleFromQuery(): Role {
  const params = new URLSearchParams(window.location.search)
  const role = params.get('role')
  if (role === 'staff' || role === 'homeowner' || role === 'trade') return role
  return 'staff'
}

function StaffHome() {
  return <h1>Staff Portal</h1>
}

function HomeownerHome() {
  return <h1>Homeowner Portal</h1>
}

function TradeHome() {
  return <h1>Trade Portal</h1>
}

export function App() {
  const role = getRoleFromQuery()

  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${role}`} replace />} />
      <Route path="/staff" element={<StaffHome />} />
      <Route path="/homeowner" element={<HomeownerHome />} />
      <Route path="/trade" element={<TradeHome />} />
    </Routes>
  )
}
