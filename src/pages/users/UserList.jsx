import { NavLink } from 'react-router-dom'

export default function UserList() {
  return (
    <div>
      <h1>Users</h1>
      <ul>
        <li><NavLink to="/users/u1">User u1</NavLink></li>
        <li><NavLink to="/users/u2">User u2</NavLink></li>
      </ul>
    </div>
  )
}




