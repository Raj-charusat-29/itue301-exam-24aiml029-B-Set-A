// Status-to-colour map for parcel status pills
const STATUS_COLORS = {
  booked: 'blue',
  'in-transit': 'orange',
  'out-for-delivery': 'purple',
  delivered: 'green',
  cancelled: 'grey',
};

// Presentational component: receives all parcel fields and onCancel callback via props
export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const pillColor = STATUS_COLORS[status] || 'grey';

  return (
    <div className="parcel-card">
      <div className="parcel-header">
        <strong>{trackingId}</strong>
        <div className="parcel-badges">
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          <span className={`status-pill status-${pillColor}`}>{status}</span>
        </div>
      </div>

      <div className="parcel-details">
        <p><strong>Destination:</strong> {destinationCity}</p>
        <p><strong>Weight:</strong> {weightKg} kg</p>
        <p><strong>Service:</strong> {serviceType}</p>
        <p><strong>Charge:</strong> ₹{charge}</p>
      </div>

      {status === 'booked' && (
        <button
          type="button"
          className="btn-danger"
          onClick={() => onCancel(trackingId)}
        >
          Cancel
        </button>
      )}
    </div>
  );
}
