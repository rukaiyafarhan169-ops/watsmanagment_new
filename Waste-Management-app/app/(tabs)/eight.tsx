import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, BackHandler, Platform } from 'react-native'; // ✅ Added BackHandler & Platform
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router'; // ✅ Added for navigation

type WasteType = 'Plastic Waste' | 'Organic Waste' | 'E-Waste';

interface CollectionItem {
  day: string;
  time: string;
  wasteTypes: WasteType[];
  lorryNumber: string;
}

// Full list of towns in Kandy District with Madawala added
const kandyTowns: Record<string, CollectionItem[]> = {
  Abasingammedda: [],
  Adhikarigama: [],
  Akkarawatta: [],
  Aladeniya: [],
  'Alagalla Kondagama': [],
  'Alagalla Pahalagama': [],
  Alagoda: [],
  Alakoladeniya: [],
  Alakolamaditta: [],
  Alanduwaka: [],
  Alapalawala: [],
  Alapalawela: [],
  Alawattegama: [],
  Alawatugoda: [],
  Alkemada: [],
  Aludeniya: [],
  Alugolla: [],
  'Alugolla, Lewdeniya': [],
  'Alutgama (Kandy District)': [],
  Alutnuwara: [],
  Ambagastenna: [],
  Ambatenna: [],
  Akurana: [
    { day: 'Monday', time: '7:00 AM - 9:00 AM', wasteTypes: ['Plastic Waste'], lorryNumber: 'CP001' },
  ],
  Madawala: [
    { day: 'Monday', time: '7:00 AM - 9:00 AM', wasteTypes: ['Plastic Waste'], lorryNumber: 'CP101' },
    { day: 'Tuesday', time: '7:30 AM - 9:30 AM', wasteTypes: ['Organic Waste'], lorryNumber: 'CP102' },
    { day: 'Wednesday', time: '6:00 AM - 8:00 AM', wasteTypes: ['E-Waste'], lorryNumber: 'CP103' },
  ],
};

const kandyDistricts: Record<string, Record<string, CollectionItem[]>> = {
  Kandy: kandyTowns,
  Matale: {},
  NuwaraEliya: {},
};

export default function App() {
  const router = useRouter(); // ✅ Added
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedTown, setSelectedTown] = useState('');
  const [selectedType, setSelectedType] = useState<WasteType | ''>('');
  const [results, setResults] = useState<CollectionItem[]>([]);

  // ✅ Android back button handler
  useEffect(() => {
    if (Platform.OS === 'android') {
      const backAction = () => {
        router.push('/six'); // Navigate to page six
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      );

      return () => backHandler.remove();
    }
  }, []);

  const handleDistrictChange = (district: string) => {
    setSelectedDistrict(district);
    setSelectedTown('');
    setResults([]);
  };

  const handleTownChange = (town: string) => {
    setSelectedTown(town);
    updateResults(selectedDistrict, town, selectedType);
  };

  const handleTypeChange = (type: WasteType | '') => {
    setSelectedType(type);
    updateResults(selectedDistrict, selectedTown, type);
  };

  const updateResults = (district: string, town: string, type: WasteType | '') => {
    if (!district || !town) return setResults([]);
    const townData = kandyDistricts[district][town] || [];
    const filtered = type ? townData.filter(item => item.wasteTypes.includes(type)) : townData;
    setResults(filtered);
  };

  const renderItem = ({ item }: { item: CollectionItem }) => (
    <View style={styles.tableRow}>
      <Text style={styles.tableCell}>{item.day}</Text>
      <Text style={styles.tableCell}>{item.time}</Text>
      <Text style={styles.tableCell}>{item.wasteTypes.join(', ')}</Text>
      <Text style={styles.tableCell}>{item.lorryNumber}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Garbage Collection Schedule</Text>

      <Text style={styles.label}>Select District</Text>
      <Picker selectedValue={selectedDistrict} onValueChange={handleDistrictChange} style={styles.picker}>
        <Picker.Item label="-- Select District --" value="" />
        {Object.keys(kandyDistricts).map(dist => (
          <Picker.Item key={dist} label={dist} value={dist} />
        ))}
      </Picker>

      {selectedDistrict && (
        <>
          <Text style={styles.label}>Select Town</Text>
          <Picker selectedValue={selectedTown} onValueChange={handleTownChange} style={styles.picker}>
            <Picker.Item label="-- Select Town --" value="" />
            {Object.keys(kandyDistricts[selectedDistrict])
              .sort()
              .map(town => (
                <Picker.Item key={town} label={town} value={town} />
              ))}
          </Picker>
        </>
      )}

      {selectedTown && (
        <>
          <Text style={styles.label}>Select Garbage Type</Text>
          <Picker selectedValue={selectedType} onValueChange={handleTypeChange} style={styles.picker}>
            <Picker.Item label="-- All Types --" value="" />
            <Picker.Item label="Plastic Waste" value="Plastic Waste" />
            <Picker.Item label="Organic Waste" value="Organic Waste" />
            <Picker.Item label="E-Waste" value="E-Waste" />
          </Picker>
        </>
      )}

      {results.length > 0 ? (
        <View>
          <View style={styles.tableHeader}>
            <Text style={styles.tableCell}>Day</Text>
            <Text style={styles.tableCell}>Time</Text>
            <Text style={styles.tableCell}>Type</Text>
            <Text style={styles.tableCell}>Lorry</Text>
          </View>
          <FlatList data={results} keyExtractor={(item, i) => item.lorryNumber + i} renderItem={renderItem} />
        </View>
      ) : (
        selectedTown && <Text style={styles.noData}>No collection data found.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  label: { fontSize: 14, marginBottom: 4, marginTop: 10 },
  picker: { height: 50, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', marginBottom: 10 },
  tableHeader: { flexDirection: 'row', backgroundColor: '#eee', borderBottomWidth: 1, borderColor: '#ccc', paddingVertical: 6 },
  tableRow: { flexDirection: 'row', paddingVertical: 6, borderBottomWidth: 1, borderColor: '#e0e0e0' },
  tableCell: { flex: 1, textAlign: 'center', fontSize: 13 },
  noData: { textAlign: 'center', marginTop: 20, fontStyle: 'italic' },
});
