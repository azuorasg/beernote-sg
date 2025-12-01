// src/hooks/useGeolocation.js
import { useState, useEffect } from 'react';

export default function useGeolocation() {
  const [position, setPosition] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  // Try to get from cache first (for offline)
    const cached = localStorage.getItem('beernote_last_location');
    if (cached) {
      const parsed = JSON.parse(cached);
      // Only use if less than 1 hour old
      if (Date.now() - parsed.timestamp < 60 * 60 * 1000) {
        setPosition(parsed.coords);
        setLoading(false);
      }
    }

    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      setLoading(false);
      return;
    }

    const handleSuccess = (pos) => {
      const coords = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      };
      setPosition(coords);
      setError(null);
      setLoading(false);

      // Cache for offline use
      localStorage.setItem('beernote_last_location', JSON.stringify({
        coords,
        timestamp: Date.now()
      }));
    };

    const handleError = (err) => {
      setError(err.message);
      setLoading(false);
    };

    navigator.geolocation.getCurrentPosition(
      handleSuccess,
      handleError,
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );

    // Optional: Watch position for real-time updates
    const watcher = navigator.geolocation.watchPosition(handleSuccess, handleError, {
      enableHighAccuracy: true,
      timeout: 30000,
      maximumAge: 300000
    });

    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  return { position, error, loading };
}