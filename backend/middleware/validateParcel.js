// Validate parcel booking payload before any database call
const validateParcel = (req, res, next) => {
  const { destinationCity, weightKg, serviceType } = req.body || {};

  if (!destinationCity || typeof destinationCity !== 'string' || !destinationCity.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Destination city is required',
    });
  }

  const weight = Number(weightKg);
  if (
    weightKg === undefined ||
    weightKg === null ||
    weightKg === '' ||
    typeof weightKg === 'boolean' ||
    !Number.isFinite(weight)
  ) {
    return res.status(400).json({
      success: false,
      message: 'Weight must be a valid number',
    });
  }

  if (serviceType !== undefined && !['standard', 'express'].includes(serviceType)) {
    return res.status(400).json({
      success: false,
      message: 'Service type must be standard or express',
    });
  }

  next();
};

module.exports = validateParcel;
