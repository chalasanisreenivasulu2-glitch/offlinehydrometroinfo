import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, ActivityIndicator } from 'react-native';
import { getAllStations } from '../data/stationData';
import * as Location from 'expo-location';

export default function NearbyStationsScreen() {
  const [location, setLocation] = useState(null);
  const [nearbyStations, setNearbyStations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc.coords);
        findNearbyStations(loc.coords);
      }
    } catch (error) {
      console.log('Location error:', error);
    }
    setLoading(false);
  };

  const findNearbyStations = (userLocation) => {
    const stations = getAllStations();
    const withDistance = stations.map(station => ({
      ...station,
      distance: calculateDistanceInKm(
        userLocation.latitude,
        userLocation.longitude,
        station.coordinates.lat,
        station.coordinates.lng
      )
    }));
    withDistance.sort((a, b) => a.distance - b.distance);
    setNearbyStations(withDistance.slice(0, 10));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>📍 Nearby Stations</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#0066CC" />
      ) : (
        <FlatList
          data={nearbyStations}
          keyExtractor={item => item.id}
          renderItem={({ item, index }) => (
            <View style={styles.stationCard}>
              <View style={styles.rank}>
                <Text style={styles.rankText}>{index + 1}</Text>
              </View>
              <View style={styles.stationInfo}>
                <Text style={styles.stationName}>{item.name}</Text>
                <Text style={styles.distance}>{item.distance.toFixed(1)} km away</Text>
                <View style={styles.lines}>
                  {item.lineColors.map((color, i) => (
                    <View key={i} style={[styles.lineDot, { backgroundColor: color }]} />
                  ))}
                </View>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

function calculateDistanceInKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 15 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 15, textAlign: 'center' },
  stationCard: { flexDirection: 'row', backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 2 },
  rank: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#0066CC', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  rankText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  stationInfo: { flex: 1 },
  stationName: { fontSize: 16, fontWeight: '600', color: '#333' },
  distance: { fontSize: 14, color: '#0066CC', marginTop: 3 },
  lines: { flexDirection: 'row', marginTop: 5 },
  lineDot: { width: 12, height: 12, borderRadius: 6, marginRight: 5 },
});
