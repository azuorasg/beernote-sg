import { singaporeVenues } from '../data/singaporeVenues';
import PromoCard from '../components/PromoCard';

export default function Venues() {
  const venuesList = singaporeVenues.filter(v => v.type === 'venue');
  return (
    <div className="page">
      <h1>📍 All Venues</h1>
      <div className="list">
        {venuesList.map(venue => <PromoCard key={venue.id} {...venue} />)}
      </div>
    </div>
  );
}