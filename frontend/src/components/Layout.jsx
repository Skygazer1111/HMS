import { NavLink } from 'react-router-dom';
import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="logo">HMS</div>
        <nav>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
            Dashboard
          </NavLink>
          <NavLink to="/patients" className={({ isActive }) => (isActive ? 'active' : '')}>
            Patients
          </NavLink>
          <NavLink to="/doctors" className={({ isActive }) => (isActive ? 'active' : '')}>
            Doctors
          </NavLink>
          <NavLink to="/appointments" className={({ isActive }) => (isActive ? 'active' : '')}>
            Appointments
          </NavLink>
        </nav>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
