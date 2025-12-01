import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';  // This is the key import
import L from 'leaflet';
import useGeolocation from '../hooks/useGeolocation';
import { singaporeVenues } from '../data/singaporeVenues';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.css';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.Default.css';
import 'leaflet/dist/leaflet.css';


// ... rest of the code unchanged

// Fix default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const beerIcon = L.divIcon({
  html: '<div style="font-size:36px">Beer Mug</div>',
  className: 'beer-marker',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

const userIcon = L.divIcon({
  html: '<div style="background:#007bff;width:16px;height:16px;border:3px solid white;border-radius:50%;box-shadow:0 0 10px #000"></div>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

function FlyToUser({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo([position.lat, position.lng], 14, { duration: 1.5 });
  }, [position, map]);
  return null;
}

export default function MapView() {
  const { position, loading, error } = useGeolocation();

  const center = position ? [position.lat, position.lng] : [1.3521, 103.8198];

  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <MapContainer center={center} zoom={12} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        <FlyToUser position={position} />

        {position && (
          <Marker position={[position.lat, position.lng]} icon={userIcon}>
            <Popup>You are here</Popup>
          </Marker>
        )}

        <MarkerClusterGroup chunkedLoading>
          {singaporeVenues.map(venue => (
            <Marker key={venue.id} position={[venue.lat, venue.lng]} icon={beerIcon}>
              <Popup>
                <div style={{ textAlign: 'center' }}>
                  <strong>{venue.name}</strong><br />
                  <span style={{
                    background: venue.type === 'deal' ? '#FF9A00' : venue.type === 'event' ? '#E91E63' : '#4CAF50',
                    color: 'white',
                    padding: '2px 8px',
                    borderRadius: 12,
                    fontSize: 11
                  }}>
                    {venue.type.toUpperCase()}
                  </span><br /><br />
                  {venue.deal}
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>

      <div style={{
        position: 'absolute', top: 10, left: 10, right: 10,
        background: 'rgba(0,0,0,0.75)', color: 'white', padding: 15,
        borderRadius: 12, zIndex: 1000, textAlign: 'center'
      }}>
        <h2 style={{ margin: 0 }}>BeerNote Map • Singapore</h2>
        {loading && <small>Finding you...</small>}
        {position && <small>116+ craft spots near you</small>}
        {error && <small>All Singapore venues shown</small>}
      </div>
    </div>
  );
}