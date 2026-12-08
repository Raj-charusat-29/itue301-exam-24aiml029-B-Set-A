const parcelEvents = require('../events/parcelEvents');

// Subscribe once to parcel-booked events and simulate a 2s SMS notification
parcelEvents.on('parcel-booked', ({ trackingId, destinationCity, email }) => {
  try {
    console.log(
      `[NOTIFY] start ${new Date().toISOString()} | trackingId=${trackingId} destination=${destinationCity} email=${email}`
    );

    setTimeout(() => {
      try {
        console.log(
          `[NOTIFY] done ${new Date().toISOString()} | trackingId=${trackingId} email=${email}`
        );
      } catch (err) {
        console.error('[NOTIFY] error:', err.message);
      }
    }, 2000);
  } catch (err) {
    console.error('[NOTIFY] error:', err.message);
  }
});
