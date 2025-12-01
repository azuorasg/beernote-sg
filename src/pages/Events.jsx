import { singaporeVenues } from '../data/singaporeVenues';
import PromoCard from '../components/PromoCard';

export default function Events() {
  const events = singaporeVenues.filter(v => v.type === 'event');
  return (
    <div className="page">
      <h1>🍻 Upcoming Events</h1>
      <div className="list">
        {events.map(event => <PromoCard key={event.id} {...event} />)}
      </div>
    </div>
  );
}