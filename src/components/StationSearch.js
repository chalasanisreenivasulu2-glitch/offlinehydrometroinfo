import React, { useState } from 'react';
import { View, TextInput, FlatList, Text, TouchableOpacity } from 'react-native';

const StationSearch = ({ stations, onSelect }) => {
  const [search, setSearch] = useState('');
  
  const filteredStations = stations.filter(station =>
    station.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View>
      <TextInput
        placeholder="Search station..."
        value={search}
        onChangeText={setSearch}
        testID="station-search-input"
      />
      <FlatList
        data={filteredStations}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => onSelect(item)}>
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default StationSearch;