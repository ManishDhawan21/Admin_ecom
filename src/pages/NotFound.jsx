import { NavLink } from 'react-router-dom'

export default function NotFound() {
  return (
    <div>
      <h1>404 - Not Found</h1>
      <p>The page you requested does not exist.</p>
      <NavLink to="/">Go to Dashboard</NavLink>
    </div>
  )
}




