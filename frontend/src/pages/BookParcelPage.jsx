import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

export default function BookParcelPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');

  const [error, setError] = useState('');
  const [trackingId, setTrackingId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Fetch hubs once on mount
  useEffect(() => {
    const fetchHubs = async () => {
      try {
        const res = await fetch(`${API_URL}/hubs`);
        const data = await res.json();
        if (res.ok && data.hubs) {
          setHubs(data.hubs);
          const firstOperational = data.hubs.find((h) => h.isOperational);
          if (firstOperational) {
            setOriginHubId(firstOperational._id);
          }
        }
      } catch {
        setError('Failed to load hubs.');
      }
    };
    fetchHubs();
  }, []);

  // Derived during render, never stored in state
  const numericWeight = Number(weightKg);
  const estimatedCharge =
    numericWeight > 0
      ? Math.round((50 + 20 * numericWeight) * (serviceType === 'express' ? 1.5 : 1))
      : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setTrackingId('');
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        }),
      });

      if (res.status === 401) {
        logout();
        navigate('/');
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        setError(Array.isArray(data.message) ? data.message.join(', ') : data.message || 'Booking failed');
        return;
      }

      setTrackingId(data.parcel.trackingId);
      setDestinationCity('');
      setWeightKg('1');
      setServiceType('standard');
    } catch {
      setError('Unable to book parcel. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="card form-card">
        <h2>Book a Parcel</h2>

        {error && <p className="error-text">{error}</p>}
        {trackingId && (
          <p className="success-text">
            Parcel booked successfully! Tracking ID: <strong>{trackingId}</strong>
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label>
            Origin Hub
            <select
              value={originHubId}
              onChange={(e) => setOriginHubId(e.target.value)}
              required
            >
              <option value="">-- Select Origin Hub --</option>
              {hubs.map((hub) => (
                <option
                  key={hub._id}
                  value={hub._id}
                  disabled={!hub.isOperational}
                >
                  {hub.name} ({hub.city}){!hub.isOperational ? ' - Not Operational' : ''}
                </option>
              ))}
            </select>
          </label>

          <label>
            Destination City
            <input
              type="text"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              placeholder="e.g. Pune"
              required
            />
          </label>

          <label>
            Weight (kg, 0.1 - 30)
            <input
              type="number"
              step="0.1"
              min="0.1"
              max="30"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              required
            />
          </label>

          <label>
            Service Type
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="standard">Standard</option>
              <option value="express">Express</option>
            </select>
          </label>

          <p className="estimate-box">
            Estimated charge: ₹{estimatedCharge}
          </p>

          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Booking...' : 'Book Parcel'}
          </button>
        </form>
      </div>
    </div>
  );
}
