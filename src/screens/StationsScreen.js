import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { metroLines } from '../data/stationData';

export default function StationsScreen() {
  const [search, setSearch] = useState('');
  const allStations = metroLines.flatMap(line => 
    line.stations.map(name => ({ name, line: line.name, color: line.color }))
  ).filter((v, i, a) => a.findIndex(t => t.name === v.name) === i);

  const filtered = allStations.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <SafeAreaView style={styles.container}>
      <TextInput style={styles.searchInput} placeholder="Search stations..." value={search} onChangeText={setSearch} />
      <FlatList data={filtered} keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.stationCard}>
            <Text style={styles.stationName}>{item.name}</Text>
            <View style={[styles.lineBadge, { backgroundColor: item.color }]}>
              <Text style={styles.lineText}>{item.line}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  searchInput: { backgroundColor: '#fff', margin: 15, padding: 12, borderRadius: 8, fontSize: 16, borderWidth: 1, borderColor: '#ddd' },
  stationCard: { backgroundColor: '#fff', padding: 15, marginHorizontal: 15, marginBottom: 8, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 1 },
  stationName: { fontSize: 16, fontWeight: '600', color: '#333' },
  lineBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  lineText: { color: '#fff', fontSize: 12, fontWeight: '600' },
});
