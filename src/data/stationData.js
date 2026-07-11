// Complete Hyderabad Metro Station Data
export const metroLines = [
  {
    id: 1,
    name: 'Red Line',
    color: '#E53935',
    stations: [
      'Miyapur', 'JNTU College', 'KPHB Colony', 'Kukatpally', 'Balanagar',
      'Moosapet', 'Bharat Nagar', 'Erragadda', 'ESI Hospital', 'SR Nagar',
      'Ameerpet', 'Punjagutta', 'Irrum Manzil', 'Khairatabad', 'Lakdikapul',
      'Assembly', 'Nampally', 'Gandhi Bhavan', 'Osmania Medical College',
      'MG Bus Station', 'Malakpet', 'New Market', 'Musarambagh', 'Dilsukhnagar',
      'Chaitanyapuri', 'Victoria Memorial', 'LB Nagar'
    ]
  },
  {
    id: 2,
    name: 'Blue Line',
    color: '#1E88E5',
    stations: [
      'Raidurg', 'HITEC City', 'Durgam Cheruvu', 'Madhapur', 'Peddamma Temple',
      'Jubilee Hills Check Post', 'Road No 5 Jubilee Hills', 'Yusufguda',
      'Madhura Nagar', 'Ameerpet', 'Begumpet', 'Prakash Nagar', 'Rasoolpura',
      'Paradise', 'Parade Grounds', 'Secunderabad East', 'Mettuguda',
      'Tarnaka', 'Habsiguda', 'NGRI', 'Stadium', 'Uppal', 'Nagole'
    ]
  },
  {
    id: 3,
    name: 'Green Line',
    color: '#43A047',
    stations: [
      'JBS', 'Parade Grounds', 'Secunderabad West', 'Gandhi Hospital',
      'Musheerabad', 'RTC Cross Roads', 'Chikkadpally', 'Narayanguda',
      'Sultan Bazar', 'MG Bus Station'
    ]
  }
];

// Flatten all stations with line info
export const getAllStations = () => {
  const allStations = [];
  metroLines.forEach(line => {
    line.stations.forEach((stationName, index) => {
      const existing = allStations.find(s => s.name === stationName);
      if (existing) {
        existing.lines.push(line.name);
        existing.lineColors.push(line.color);
      } else {
        allStations.push({
          id: `${line.id}-${index}`,
          name: stationName,
          lines: [line.name],
          lineColors: [line.color],
          coordinates: getStationCoordinates(stationName)
        });
      }
    });
  });
  return allStations;
};

// Approximate coordinates for stations
const getStationCoordinates = (stationName) => {
  const coordinates = {
    'Miyapur': { lat: 17.4965, lng: 78.3677 },
    'Ameerpet': { lat: 17.4375, lng: 78.4484 },
    'LB Nagar': { lat: 17.3460, lng: 78.5565 },
    'Raidurg': { lat: 17.4277, lng: 78.3790 },
    'HITEC City': { lat: 17.4435, lng: 78.3872 },
    'Nagole': { lat: 17.3904, lng: 78.5661 },
    'JBS': { lat: 17.4499, lng: 78.4975 },
    'MG Bus Station': { lat: 17.3783, lng: 78.4813 },
    'Parade Grounds': { lat: 17.4482, lng: 78.4820 },
  };
  return coordinates[stationName] || { lat: 17.3850, lng: 78.4867 };
};

// Calculate distance between stations
export const calculateDistance = (station1, station2) => {
  const line1 = metroLines.find(l => l.stations.includes(station1));
  const line2 = metroLines.find(l => l.stations.includes(station2));
  
  if (!line1 || !line2) return Infinity;
  
  if (line1.id === line2.id) {
    return Math.abs(line1.stations.indexOf(station1) - line1.stations.indexOf(station2));
  }
  
  // If different lines, calculate via interchange
  const interchanges = ['Ameerpet', 'MG Bus Station', 'Parade Grounds'];
  let minDistance = Infinity;
  
  interchanges.forEach(interchange => {
    const dist1 = Math.abs(line1.stations.indexOf(station1) - line1.stations.indexOf(interchange));
    const dist2 = Math.abs(line2.stations.indexOf(station2) - line2.stations.indexOf(interchange));
    minDistance = Math.min(minDistance, dist1 + dist2);
  });
  
  return minDistance;
};
