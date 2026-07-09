import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, TouchableOpacity, StatusBar, Platform } from 'react-native';

const LINES = [
  { id: 'RED', name: 'Red Line', color: '#E31E24', route: 'Miyapur - LB Nagar' },
  { id: 'GREEN', name: 'Green Line', color: '#009846', route: 'JBS - MG Bus Station' },
  { id: 'BLUE', name: 'Blue Line', color: '#007ABB', route: 'Nagole - Raidurg' }
];

const STATIONS = [
  { id: 'MYP', name: 'Miyapur', line: 'RED', color: '#E31E24' },
  { id: 'AMT', name: 'Ameerpet', line: 'RED', color: '#E31E24' },
  { id: 'LBN', name: 'LB Nagar', line: 'RED', color: '#E31E24' },
  { id: 'RTC', name: 'RTC X Roads', line: 'GREEN', color: '#009846' },
  { id: 'SCR', name: 'Secunderabad', line: 'GREEN', color: '#009846' },
  { id: 'HTC', name: 'Hitec City', line: 'BLUE', color: '#007ABB' },
];

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0066B3" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hyderabad Metro</Text>
        <Text style={styles.headerTime}>
          {currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🚇 Metro Lines</Text>
          {LINES.map(line => (
            <View key={line.id} style={styles.lineCard}>
              <View style={[styles.lineBar, { backgroundColor: line.color }]} />
              <View style={styles.lineInfo}>
                <Text style={styles.lineName}>{line.name}</Text>
                <Text style={styles.lineRoute}>{line.route}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>📍 Stations</Text>
          {STATIONS.map(station => (
            <View key={station.id} style={styles.stationCard}>
              <View style={[styles.dot, { backgroundColor: station.color }]} />
              <Text style={styles.stationName}>{station.name}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Hyderabad Metro Rail • HMRL</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: '#0066B3', padding: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFF' },
  headerTime: { fontSize: 14, color: '#B3D9FF', marginTop: 4 },
  content: { flex: 1, padding: 16 },
  card: { backgroundColor: '#FFF', borderRadius: 16, padding: 20, marginBottom: 16, ...Platform.select({ ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8 }, android: { elevation: 3 } }) },
  cardTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  lineCard: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#F8F8F8', borderRadius: 12, marginBottom: 12 },
  lineBar: { width: 6, height: 60, borderRadius: 3, marginRight: 16 },
  lineInfo: { flex: 1 },
  lineName: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  lineRoute: { fontSize: 14, color: '#666' },
  stationCard: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 12 },
  stationName: { fontSize: 16, fontWeight: '600' },
  footer: { backgroundColor: '#F8F8F8', paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  footerText: { fontSize: 12, color: '#999', textAlign: 'center' }
});

export default App;