import { NavLink } from 'react-router-dom';
import './BottomNav.css';

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" end className="nav-item">
        <span className="icon">Home</span>
        <span className="label">Home</span>
      </NavLink>
      <NavLink to="/promos" className="nav-item">
        <span className="icon">Deals</span>
        <span className="label">Deals</span>
      </NavLink>
      <NavLink to="/events" className="nav-item">
        <span className="icon">Events</span>
        <span className="label">Events</span>
      </NavLink>
      <NavLink to="/venues" className="nav-item">
        <span className="icon">Venues</span>
        <span className="label">Venues</span>
      </NavLink>
      <NavLink to="/map" className="nav-item">
        <span className="icon">Map</span>
        <span className="label">Map</span>
      </NavLink>
    </nav>
  );
}