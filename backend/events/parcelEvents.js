const EventEmitter = require('events');

// EventEmitter subclass for parcel booking notifications
class ParcelEvents extends EventEmitter {}

// Export one shared instance across the backend
module.exports = new ParcelEvents();
