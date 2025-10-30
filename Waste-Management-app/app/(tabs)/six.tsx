
import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  BackHandler,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const containerMargin = 12;
const containerWidth = windowWidth * 0.8;
const containerHeight = 150;

export default function Six() {
  const router = useRouter();

  // ✅ Handle Android back button — always go to tab two
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        router.replace('/(tabs)/two');
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      );

      return () => backHandler.remove();
    }, [])
  );

  // ✅ Topics list
  const topics = [
    { key: 'gps', title: 'GPS', image: require('../../assets/images/truck2.png') },
    { key: 'reporting', title: 'Reporting/Complaint', image: require('../../assets/images/report.png') },
    { key: 'schedule', title: 'Collection Schedule', image: require('../../assets/images/calender.png') },
    { key: 'specialRequest', title: 'Special Request', image: require('../../assets/images/request.png') },
    { key: 'alerts', title: 'Alerts', image: require('../../assets/images/alert.png') },
    { key: 'compost', title: 'Register for Compost Program', image: require('../../assets/images/register.png') },
  ];

  // ✅ Handle topic press navigation
  const handleTopicPress = (key: string) => {
    console.log('🔹 Topic pressed:', key);

    if (key === 'reporting') {
      router.push('/seven');
      console.log('✅ Navigated to page seven');
    } else if (key === 'schedule') {
      router.push('/eight');
      console.log('✅ Navigated to page eight');
    } else if (key === 'gps') {
      router.push('/gps');
      console.log('✅ Navigated to GPS page');
    } else if (key === 'specialRequest') {
      router.push('/nine');
    } else if (key === 'compost') {
      router.push('/ten');
    } else if (key === 'alerts') {
      router.push('/notification');
    } else {
      alert(`Pressed: ${key}`);
    }
  };

  // ✅ Handle profile press
  const handleProfilePress = () => {
    router.push('/profile');
  };

  return (
    <LinearGradient
      colors={['#d3d3d3', '#7a7a7a']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.phoneWrapper}
    >
      <TouchableOpacity
        style={styles.profileIcon}
        onPress={handleProfilePress}
        activeOpacity={0.7}
      >
        <Image
          source={require('../../assets/images/profile.png')}
          style={styles.profileImage}
        />
      </TouchableOpacity>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.headerText}>Tap a feature to continue</Text>
        <View style={styles.grid}>
          {topics.map(({ key, title, image }) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.topicContainer,
                { width: containerWidth, height: containerHeight, marginVertical: containerMargin },
              ]}
              onPress={() => handleTopicPress(key)}
              activeOpacity={0.7}
            >
              <Image source={image} style={styles.topicImage} resizeMode="contain" />
              <Text style={styles.topicText} numberOfLines={2}>
                {title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  phoneWrapper: {
    flex: 1,
    height: windowHeight,
    borderRadius: 0,
    paddingVertical: 20,
    paddingHorizontal: 6,
  },
  profileIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  scrollContent: {
    paddingTop: 70,
    paddingBottom: 40,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 30,
  },
  grid: {
    width: '100%',
    alignItems: 'center',
  },
  topicContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
    flexDirection: 'row',
  },
  topicImage: {
    width: 90,
    height: 90,
    marginRight: 20,
    alignSelf: 'flex-start',
  },
  topicText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    textAlign: 'left',
    flexShrink: 1,
  },
});
