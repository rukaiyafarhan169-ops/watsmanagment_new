import React, { useEffect, useState } from 'react'; 
import { View, Text, BackHandler, Platform } from 'react-native'; // ✅ Added BackHandler & Platform
import { WebView } from 'react-native-webview';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router'; // ✅ Added for navigation

const MapScreen = () => {
  const router = useRouter(); // ✅ Added
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // ✅ Handle Android back button
  useEffect(() => {
    if (Platform.OS === 'android') {
      const backAction = () => {
        router.push('/six'); // Navigate to page six
        return true; // Prevent default back action
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      );

      return () => backHandler.remove();
    }
  }, []);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
    })();
  }, []);

  const html = location
    ? `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css"/>
      <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
      <style> html, body, #map { height: 100%; margin: 0; padding: 0; } </style>
    </head>
    <body>
      <div id="map"></div>
      <script>
        const map = L.map('map').setView([${location.latitude}, ${location.longitude}], 15);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        // User marker
        L.marker([${location.latitude}, ${location.longitude}]).addTo(map)
          .bindPopup('You are here').openPopup();

        // Fake road path (simulated)
        const path = [
          [${location.latitude + 0.001}, ${location.longitude + 0.001}],
          [${location.latitude + 0.002}, ${location.longitude + 0.002}],
          [${location.latitude + 0.003}, ${location.longitude + 0.0015}],
          [${location.latitude + 0.004}, ${location.longitude + 0.001}],
          [${location.latitude + 0.005}, ${location.longitude + 0.002}]
        ];

        // Red circle as lorry
        const lorryMarker = L.circleMarker(path[0], {radius: 10, color: 'red', fillColor: 'red'}).addTo(map);

        // Slow smooth movement along the path
        let index = 0;
        let nextIndex = 1;
        const steps = 300; // more steps = slower movement
        let currentStep = 0;

        setInterval(() => {
          const [lat1, lng1] = path[index];
          const [lat2, lng2] = path[nextIndex];

          const newLat = lat1 + ((lat2 - lat1) * currentStep) / steps;
          const newLng = lng1 + ((lng2 - lng1) * currentStep) / steps;

          lorryMarker.setLatLng([newLat, newLng]);

          currentStep++;
          if (currentStep > steps) {
            currentStep = 0;
            index = nextIndex;
            nextIndex = (nextIndex + 1) % path.length;
          }
        }, 300); // update every 300ms
      </script>
    </body>
    </html>
  `
    : '<h3>Loading map...</h3>';

  return (
    <View style={{ flex: 1 }}>
      {location ? (
        <WebView originWhitelist={['*']} source={{ html }} style={{ flex: 1 }} />
      ) : (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>{errorMsg || 'Fetching location...'}</Text>
        </View>
      )}
    </View>
  );
};

export default MapScreen;
