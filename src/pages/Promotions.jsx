import { useEffect, useState } from 'react';
import useGeolocation from '../hooks/useGeolocation';
import { calculateDistance } from '../utils/distance';
import { singaporeVenues } from '../data/singaporeVenues';
import PromoCard from '../components/PromoCard';

export default function Promotions() {
  const { position, error, loading } = useGeolocation();
  const [sortedPromos, setSortedPromos] = useState([]);

  useEffect(() => {
    let promos = singaporeVenues.filter(v => v.type === 'deal');
    if (position && promos.length > 0) {
      const withDistance = promos.map(promo => ({
        ...promo,
        distance: calculateDistance(position.lat, position.lng, promo.lat, promo.lng)
      }));
      const sorted = withDistance.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
      setSortedPromos(sorted);
    } else {
      setSortedPromos(promos.map(p => ({ ...p, distance: "—" })));
    }
  }, [position]);

  return (
    <div className="page">
      <header className="page-header">
        <h1>🔥 Nearby Beer Deals</h1>
        {loading && <p>Getting your location…</p>}
        {error && <p>Showing all deals</p>}
        {position && <p>Deals near you</p>}
      </header>
      <div className="list">
        {sortedPromos.map(promo => (
          <PromoCard key={promo.id} {...promo} />
        ))}
      </div>
    </div>
  );
}