import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const phoneWrapperWidth = windowWidth * 0.25;
const containerMargin = 12;
const containerWidth = windowWidth * 0.8;
const containerHeight = 150;

export default function TaFiveScreen() {
  const router = useRouter();

  const topics = [
    { key: 'gps', title: 'இடம் (GPS)', image: require('../../assets/images/truck2.png') },
    { key: 'reporting', title: 'புகார் / குறைகள்', image: require('../../assets/images/report.png') },
    { key: 'schedule', title: 'சேகரிப்பு அட்டவணை', image: require('../../assets/images/calender.png') },
    { key: 'specialRequest', title: 'சிறப்பு கோரிக்கை', image: require('../../assets/images/request.png') },
    { key: 'alerts', title: 'எச்சரிக்கைகள்', image: require('../../assets/images/alert.png') },
    { key: 'compost', title: 'உரம் திட்டத்தில் பதிவு செய்யவும்', image: require('../../assets/images/register.png') },
  ];

  const handleTopicPress = (key: string) => {
    if (key === 'reporting') {
      router.push('/ta_report');
    } else if (key === 'schedule') {
      router.push('/eight');
    } else if (key === 'gps') {
      router.push('/gps');
    } else if (key === 'specialRequest') {
      router.push('/ta_specialrequest');
    } else if (key === 'compost') {
      router.push('/ta_compost');
    } else {
      Alert.alert(`நீங்கள் தேர்ந்தெடுத்த சேவை: ${key}`);
    }
  };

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
        <Text style={styles.headerText}>தயவுசெய்து ஒரு சேவையைத் தேர்ந்தெடுக்கவும்</Text>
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
