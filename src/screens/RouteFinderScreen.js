import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { metroLines, calculateDistance } from '../data/stationData';

export default function RouteFinderScreen() {
  const [fromStation, setFromStation] = useState(null);
  const [toStation, setToStation] = useState(null);
  const [route, setRoute] = useState(null);
  const [showFromList, setShowFromList] = useState(false);
  const [showToList, setShowToList] = useState(false);

  const allStations = metroLines.flatMap(line => 
    line.stations.map(name => name)
  ).filter((v, i, a) => a.indexOf(v) === i).sort();

  const findRoute = () => {
    if (!fromStation || !toStation) return;

    const fromLine = metroLines.find(l => l.stations.includes(fromStation));
    const toLine = metroLines.find(l => l.stations.includes(toStation));

    if (fromLine.id === toLine.id) {
      setRoute({
        type: 'direct',
        line: fromLine,
        stations: Math.abs(fromLine.stations.indexOf(fromStation) - toLine.stations.indexOf(toStation)),
        interchange: null
      });
    } else {
      const interchange = fromLine.stations.find(s => toLine.stations.includes(s));
      setRoute({
        type: 'interchange',
        line1: fromLine,
        line2: toLine,
        interchange: interchange,
        stations: calculateDistance(fromStation, toStation)
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>🗺️ Route Finder</Text>

        <TouchableOpacity 
          style={styles.stationSelect} 
          onPress={() => { setShowFromList(!showFromList); setShowToList(false); }}
        >
          <Text style={styles.label}>From:</Text>
          <Text style={styles.selectedText}>{fromStation || 'Select station'}</Text>
        </TouchableOpacity>

        {showFromList && allStations.map(station => (
          <TouchableOpacity 
            key={station} 
            style={styles.stationItem}
            onPress={() => { setFromStation(station); setShowFromList(false); }}
          >
            <Text>{station}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity 
          style={styles.stationSelect} 
          onPress={() => { setShowToList(!showToList); setShowFromList(false); }}
        >
          <Text style={styles.label}>To:</Text>
          <Text style={styles.selectedText}>{toStation || 'Select station'}</Text>
        </TouchableOpacity>

        {showToList && allStations.map(station => (
          <TouchableOpacity 
            key={station} 
            style={styles.stationItem}
            onPress={() => { setToStation(station); setShowToList(false); }}
          >
            <Text>{station}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.findButton} onPress={findRoute}>
          <Text style={styles.findButtonText}>Find Route</Text>
        </TouchableOpacity>

        {route && (
          <View style={styles.routeInfo}>
            <Text style={styles.routeTitle}>Route Details:</Text>
            <Text style={styles.routeText}>🚉 From: {fromStation}</Text>
            {route.type === 'interchange' && (
              <Text style={styles.routeText}>🔄 Change at: {route.interchange}</Text>
            )}
            <Text style={styles.routeText}>🏁 To: {toStation}</Text>
            <Text style={styles.stationCount}>📏 Stations: {route.stations}</Text>
            {route.type === 'direct' && (
              <View style={[styles.lineBadge, { backgroundColor: route.line.color }]}>
                <Text style={styles.lineBadgeText}>{route.line.name}</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 15 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 20, textAlign: 'center' },
  stationSelect: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
  label: { fontSize: 12, color: '#999' },
  selectedText: { fontSize: 16, color: '#333', marginTop: 5 },
  stationItem: { backgroundColor: '#fff', padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  findButton: { backgroundColor: '#0066CC', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 15 },
  findButtonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  routeInfo: { backgroundColor: '#fff', padding: 20, borderRadius: 10, marginTop: 20, elevation: 2 },
  routeTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  routeText: { fontSize: 16, color: '#555', marginBottom: 8 },
  stationCount: { fontSize: 18, fontWeight: '600', color: '#0066CC', marginTop: 5 },
  lineBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 15, alignSelf: 'flex-start', marginTop: 10 },
  lineBadgeText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
