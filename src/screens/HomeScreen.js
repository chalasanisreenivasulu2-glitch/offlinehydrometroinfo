import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

const metroLines = [
  { id: 1, name: 'Red Line', color: '#E53935', stations: 27, route: 'Miyapur to LB Nagar' },
  { id: 2, name: 'Blue Line', color: '#1E88E5', stations: 23, route: 'Raidurg to Nagole' },
  { id: 3, name: 'Green Line', color: '#43A047', stations: 15, route: 'JBS to MGBS' },
];

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>🚇 Hyderabad Metro</Text>
          <Text style={styles.subtitle}>Your Metro Companion</Text>
        </View>
        <View style={styles.metroLines}>
          {metroLines.map(line => (
            <View key={line.id} style={[styles.lineCard, { borderLeftColor: line.color }]}>
              <Text style={styles.lineName}>{line.name}</Text>
              <Text style={styles.lineInfo}>{line.route}</Text>
              <Text style={styles.stationCount}>{line.stations} Stations</Text>
            </View>
          ))}
        </View>
        <View style={styles.buttons}>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Stations')}>
            <Text style={styles.buttonText}>🔍 Search Stations</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Fare')}>
            <Text style={styles.buttonText}>💰 Calculate Fare</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Routes')}>
            <Text style={styles.buttonText}>🗺️ Route Finder</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Nearby')}>
            <Text style={styles.buttonText}>📍 Nearby Stations</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Timings')}>
            <Text style={styles.buttonText}>🕐 Train Timings</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#0066CC', padding: 20, paddingTop: 40, paddingBottom: 30, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 16, color: '#e0e0e0', marginTop: 5 },
  metroLines: { padding: 15 },
  lineCard: { backgroundColor: '#fff', padding: 15, marginBottom: 10, borderRadius: 8, borderLeftWidth: 5, elevation: 2 },
  lineName: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  lineInfo: { fontSize: 14, color: '#666', marginTop: 4 },
  stationCount: { fontSize: 12, color: '#999', marginTop: 4 },
  buttons: { padding: 15 },
  button: { backgroundColor: '#0066CC', padding: 15, borderRadius: 10, marginBottom: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
