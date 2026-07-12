import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { calculateFare } from '../utils/fareCalculator';

const stations = ['Miyapur', 'JNTU College', 'KPHB Colony', 'Ameerpet', 'Punjagutta', 'Khairatabad', 'MG Bus Station', 'Malakpet', 'Dilsukhnagar', 'LB Nagar', 'HITEC City', 'Nagole', 'JBS'];

export default function FareScreen() {
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [fare, setFare] = useState(null);
  const [type, setType] = useState('token');

  const calcFare = () => {
    if (from && to && from !== to) {
      const dist = Math.abs(stations.indexOf(from) - stations.indexOf(to));
      const result = calculateFare(dist, type);
      setFare(result);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.label}>From:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {stations.map(s => (
            <TouchableOpacity key={s} style={[styles.chip, from === s && styles.chipActive]} onPress={() => setFrom(s)}>
              <Text style={[styles.chipText, from === s && styles.chipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.label}>To:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {stations.map(s => (
            <TouchableOpacity key={s} style={[styles.chip, to === s && styles.chipActive]} onPress={() => setTo(s)}>
              <Text style={[styles.chipText, to === s && styles.chipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.typeRow}>
          <TouchableOpacity style={[styles.typeBtn, type === 'token' && styles.typeActive]} onPress={() => setType('token')}>
            <Text style={[styles.typeText, type === 'token' && styles.typeTextActive]}>Token</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.typeBtn, type === 'smartcard' && styles.typeActive]} onPress={() => setType('smartcard')}>
            <Text style={[styles.typeText, type === 'smartcard' && styles.typeTextActive]}>Smart Card (10% off)</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.calcBtn} onPress={calcFare}>
          <Text style={styles.calcText}>Calculate Fare</Text>
        </TouchableOpacity>

        {fare !== null && (
          <View style={styles.result}>
            <Text style={styles.fareText}>₹{fare}</Text>
            <Text style={styles.fareInfo}>{from} → {to} ({type === 'smartcard' ? 'Smart Card' : 'Token'})</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 15 },
  label: { fontSize: 18, fontWeight: 'bold', marginTop: 15, marginBottom: 8 },
  chip: { paddingHorizontal: 15, paddingVertical: 8, backgroundColor: '#fff', borderRadius: 20, marginRight: 8, borderWidth: 1, borderColor: '#ddd' },
  chipActive: { backgroundColor: '#0066CC', borderColor: '#0066CC' },
  chipText: { fontSize: 14, color: '#333' },
  chipTextActive: { color: '#fff' },
  typeRow: { flexDirection: 'row', marginTop: 15, gap: 10 },
  typeBtn: { flex: 1, padding: 10, backgroundColor: '#fff', borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#ddd' },
  typeActive: { backgroundColor: '#0066CC', borderColor: '#0066CC' },
  typeText: { fontSize: 14, color: '#333' },
  typeTextActive: { color: '#fff', fontWeight: '600' },
  calcBtn: { backgroundColor: '#0066CC', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  calcText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  result: { backgroundColor: '#fff', padding: 20, borderRadius: 10, marginTop: 20, alignItems: 'center', elevation: 2 },
  fareText: { fontSize: 36, fontWeight: 'bold', color: '#0066CC' },
  fareInfo: { fontSize: 14, color: '#666', marginTop: 5 },
});
