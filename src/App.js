import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Promotions from './pages/Promotions';
import Events from './pages/Events';
import Venues from './pages/Venues';
import MapView from './pages/MapView';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/promos" element={<Promotions />} />
        <Route path="/events" element={<Events />} />
        <Route path="/venues" element={<Venues />} />
        <Route path="/map" element={<MapView />} />
      </Routes>

      <nav style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: '#111', color: 'white', display: 'flex',
        justifyContent: 'space-around', padding: '12px 0', zIndex: 1000
      }}>
        <NavLink to="/" style={s=>s.isActive?active:{}}>Home</NavLink>
        <NavLink to="/promos" style={s=>s.isActive?active:{}}>Deals</NavLink>
        <NavLink to="/events" style={s=>s.isActive?active:{}}>Events</NavLink>
        <NavLink to="/venues" style={s=>s.isActive?active:{}}>Venues</NavLink>
        <NavLink to="/map" style={s=>s.isActive?active:{}}>Map</NavLink>
      </nav>
    </BrowserRouter>
  );
}

const active = { color: '#FF9A00', fontWeight: 'bold' };
export default App;