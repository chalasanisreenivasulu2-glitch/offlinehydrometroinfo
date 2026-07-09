// Hyderabad Metro Fare Calculation
// Based on distance-based fare structure

const FARE_STRUCTURE = {
  minFare: 10,
  maxFare: 60,
  // Fare slabs based on number of stations
  slabs: [
    { maxStations: 2, fare: 10 },
    { maxStations: 4, fare: 15 },
    { maxStations: 6, fare: 20 },
    { maxStations: 9, fare: 25 },
    { maxStations: 12, fare: 30 },
    { maxStations: 15, fare: 35 },
    { maxStations: 18, fare: 40 },
    { maxStations: 23, fare: 50 },
    { maxStations: Infinity, fare: 60 },
  ],
  smartCardDiscount: 0.1, // 10% discount
};

/**
 * Calculate fare based on number of stations
 * @param {number} stations - Number of stations between source and destination
 * @param {string} fareType - 'token' or 'smartcard'
 * @returns {number} - Fare amount in rupees
 */
export const calculateFare = (stations, fareType = 'token') => {
  if (stations <= 0) return 0;
  
  let fare = FARE_STRUCTURE.minFare;
  
  // Find the appropriate fare slab
  for (const slab of FARE_STRUCTURE.slabs) {
    if (stations <= slab.maxStations) {
      fare = slab.fare;
      break;
    }
  }
  
  // Apply smart card discount
  if (fareType === 'smartcard') {
    fare = Math.round(fare * (1 - FARE_STRUCTURE.smartCardDiscount));
  }
  
  return fare;
};

/**
 * Calculate distance between two stations
 * @param {object} sourceStation - Source station object with coordinates
 * @param {object} destStation - Destination station object with coordinates
 * @returns {number} - Number of stations between source and destination
 */
export const calculateDistance = (sourceStation, destStation) => {
  // This is a simplified version
  // In production, you'd use actual route data
  if (!sourceStation || !destStation) return 0;
  
  // For now, return a mock distance
  // You'll replace this with actual route calculation logic
  return Math.abs(sourceStation.id - destStation.id);
};

/**
 * Get travel time estimation
 * @param {number} stations - Number of stations
 * @returns {number} - Estimated time in minutes
 */
export const calculateTravelTime = (stations) => {
  const avgTimePerStation = 2; // 2 minutes per station
  const baseTime = 5; // 5 minutes base time
  return baseTime + (stations * avgTimePerStation);
};