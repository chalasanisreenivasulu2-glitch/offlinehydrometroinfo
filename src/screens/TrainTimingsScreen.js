import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';

const TIMINGS = {
  weekday: {
    first: '6:00 AM',
    last: '10:30 PM',
    frequency: '3-6 minutes (peak), 7-10 minutes (off-peak)',
    peakHours: '8:00 AM - 11:00 AM, 5:00 PM - 8:00 PM'
  },
  sunday: {
    first: '7:00 AM',
    last: '10:00 PM',
    frequency: '8-10 minutes',
    peakHours: '10:00 AM - 7:00 PM'
  }
};

export default function TrainTimingsScreen() {
  const [selectedDay, setSelectedDay] = useState('weekday');
  const timing = selectedDay === 'weekday' ? TIMINGS.weekday : TIMINGS.sunday;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>🕐 Train Timings</Text>

        <View style={styles.daySelector}>
          <TouchableOpacity 
            style={[styles.dayButton, selectedDay === 'weekday' && styles.dayButtonActive]}
            onPress={() => setSelectedDay('weekday')}
          >
            <Text style={[styles.dayButtonText, selectedDay === 'weekday' && styles.dayButtonTextActive]}>
              Mon - Sat
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.dayButton, selectedDay === 'sunday' && styles.dayButtonActive]}
            onPress={() => setSelectedDay('sunday')}
          >
            <Text style={[styles.dayButtonText, selectedDay === 'sunday' && styles.dayButtonTextActive]}>
              Sunday
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.timingCard}>
          <View style={styles.timingRow}>
            <Text style={styles.timingLabel}>🚂 First Train</Text>
            <Text style={styles.timingValue}>{timing.first}</Text>
          </View>
          <View style={styles.timingRow}>
            <Text style={styles.timingLabel}>🚂 Last Train</Text>
            <Text style={styles.timingValue}>{timing.last}</Text>
          </View>
          <View style={styles.timingRow}>
            <Text style={styles.timingLabel}>⏱️ Frequency</Text>
            <Text style={styles.timingValue}>{timing.frequency}</Text>
          </View>
          <View style={styles.timingRow}>
            <Text style={styles.timingLabel}>📊 Peak Hours</Text>
            <Text style={styles.timingValue}>{timing.peakHours}</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>ℹ️ Important Information</Text>
          <Text style={styles.infoText}>• Trains run every day including Sundays and public holidays</Text>
          <Text style={styles.infoText}>• Last train departs 30 minutes before closing</Text>
          <Text style={styles.infoText}>• Frequency may vary during festivals</Text>
          <Text style={styles.infoText}>• Smart cards available at all stations</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 15 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 20, textAlign: 'center' },
  daySelector: { flexDirection: 'row', marginBottom: 20 },
  dayButton: { flex: 1, padding: 12, alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, marginHorizontal: 5 },
  dayButtonActive: { backgroundColor: '#0066CC' },
  dayButtonText: { fontSize: 16, color: '#333' },
  dayButtonTextActive: { color: '#fff', fontWeight: '600' },
  timingCard: { backgroundColor: '#fff', padding: 20, borderRadius: 10, elevation: 2, marginBottom: 15 },
  timingRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee' },
  timingLabel: { fontSize: 16, color: '#555' },
  timingValue: { fontSize: 16, fontWeight: '600', color: '#333' },
  infoCard: { backgroundColor: '#E3F2FD', padding: 15, borderRadius: 10 },
  infoTitle: { fontSize: 16, fontWeight: 'bold', color: '#1565C0', marginBottom: 10 },
  infoText: { fontSize: 14, color: '#333', marginBottom: 6, lineHeight: 20 },
});
