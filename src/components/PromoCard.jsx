export default function PromoCard({ venue, deal, expires, distance }) {
  return (
    <div className="card promo-card">
      <div className="card-header">
        <h3>{venue}</h3>
        {distance && <span className="distance">{distance} km</span>}
      </div>
      <p className="deal">{deal}</p>
      {expires && <small>Expires: {expires}</small>}
    </div>
  );
}