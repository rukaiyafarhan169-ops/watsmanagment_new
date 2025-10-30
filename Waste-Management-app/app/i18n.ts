import * as Localization from 'expo-localization';
import { I18n } from 'i18n-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const i18n = new I18n();

i18n.enableFallback = true;

i18n.translations = {
  en: {
    selectLanguage: 'Select your language',
    welcome: 'Welcome!',
    signup: 'Sign Up',
    login: 'Log In',
    signupSuccess: 'Signup submitted!',
    loginSuccess: 'Login submitted!',
    fullName: 'Full Name',
    fullNamePlaceholder: 'Enter full name',
    nicNumber: 'NIC Number',
    nicNumberPlaceholder: 'Enter NIC number',
    phoneNumber: 'Phone Number',
    phoneNumberPlaceholder: 'Enter phone number',
    province: 'Province',
    selectProvince: 'Select Province',
    district: 'District',
    selectDistrict: 'Select District',
    cityTown: 'City/Town',
    cityTownPlaceholder: 'Enter city or town',
    streetVillage: 'Street/Village',
    streetVillagePlaceholder: 'Enter street or village',
    houseNumber: 'House Number',
    houseNumberPlaceholder: 'Enter house number',
    postalCode: 'Postal Code',
    postalCodePlaceholder: 'Enter postal code',
    username: 'Username',
    usernamePlaceholder: 'Enter username',
    password: 'Password',
    passwordPlaceholder: 'Enter password',
    confirmPassword: 'Confirm Password',
    confirmPasswordPlaceholder: 'Confirm your password',
  },
  si: {
    selectLanguage: 'භාෂාව තෝරන්න',
    welcome: 'ආයුබෝවන්!',
    signup: 'ලියාපදිංචි වන්න',
    login: 'ඇතුල් වන්න',
    signupSuccess: 'ලියාපදිංචිය සාර්ථකයි!',
    loginSuccess: 'ඇතුල් වීම සාර්ථකයි!',
    fullName: 'සම්පූර්ණ නම',
    fullNamePlaceholder: 'සම්පූර්ණ නම ඇතුළත් කරන්න',
    nicNumber: 'ජාතික හැඳුනුම්පත් අංකය',
    nicNumberPlaceholder: 'හැඳුනුම්පත් අංකය ඇතුළත් කරන්න',
    phoneNumber: 'දුරකථන අංකය',
    phoneNumberPlaceholder: 'දුරකථන අංකය ඇතුළත් කරන්න',
    province: 'පළාත',
    selectProvince: 'පළාත තෝරන්න',
    district: ' දිස්ත්‍රික්කය',
    selectDistrict: 'දිස්ත්‍රික්කය තෝරන්න',
    cityTown: 'නගරය/ඉඩම',
    cityTownPlaceholder: 'නගරය හෝ ඉඩම ඇතුළත් කරන්න',
    streetVillage: 'වීථිය/ගම',
    streetVillagePlaceholder: 'වීථිය හෝ ගම ඇතුළත් කරන්න',
    houseNumber: 'ගෘහ අංකය',
    houseNumberPlaceholder: 'ගෘහ අංකය ඇතුළත් කරන්න',
    postalCode: 'තැපැල් කේතය',
    postalCodePlaceholder: 'තැපැල් කේතය ඇතුළත් කරන්න',
    username: 'පරිශීලක නාමය',
    usernamePlaceholder: 'පරිශීලක නාමය ඇතුළත් කරන්න',
    password: 'මුරපදය',
    passwordPlaceholder: 'මුරපදය ඇතුළත් කරන්න',
    confirmPassword: 'මුරපදය තහවුරු කරන්න',
    confirmPasswordPlaceholder: 'මුරපදය තහවුරු කරන්න',
  },
  ta: {
    selectLanguage: 'உங்கள் மொழியை தேர்வு செய்க',
    welcome: 'வரவேற்கிறோம்!',
    signup: 'பதிவு செய்யவும்',
    login: 'உள் நுழைவு',
    signupSuccess: 'பதிவு சமர்ப்பிக்கப்பட்டது!',
    loginSuccess: 'உள் நுழைவு சமர்ப்பிக்கப்பட்டது!',
    fullName: 'முழுப்பெயர்',
    fullNamePlaceholder: 'முழுப்பெயரை உள்ளிடவும்',
    nicNumber: 'அடையாள அட்டை எண்',
    nicNumberPlaceholder: 'அடையாள அட்டை எண் உள்ளிடவும்',
    phoneNumber: 'தொலைபேசி எண்',
    phoneNumberPlaceholder: 'தொலைபேசி எண் உள்ளிடவும்',
    province: 'மாகாணம்',
    selectProvince: 'மாகாணத்தை தேர்வு செய்க',
    district: 'மாவட்டம்',
    selectDistrict: 'மாவட்டத்தை தேர்வு செய்க',
    cityTown: 'நகரம்/ஊர்',
    cityTownPlaceholder: 'நகரம் அல்லது ஊர் உள்ளிடவும்',
    streetVillage: 'தெரு/கிராமம்',
    streetVillagePlaceholder: 'தெரு அல்லது கிராமம் உள்ளிடவும்',
    houseNumber: 'வீட்டு எண்',
    houseNumberPlaceholder: 'வீட்டு எண் உள்ளிடவும்',
    postalCode: 'அஞ்சல் குறியீடு',
    postalCodePlaceholder: 'அஞ்சல் குறியீடு உள்ளிடவும்',
    username: 'பயனர்பெயர்',
    usernamePlaceholder: 'பயனர்பெயர் உள்ளிடவும்',
    password: 'கடவுச்சொல்',
    passwordPlaceholder: 'கடவுச்சொல் உள்ளிடவும்',
    confirmPassword: 'கடவுச்சொல்லை உறுதிப்படுத்து',
    confirmPasswordPlaceholder: 'கடவுச்சொல்லை உறுதிப்படுத்து',
  },
};

//i18n.locale = Localization.locale || 'en';
const deviceLanguage = Localization.getLocales()[0].languageTag;


export async function setLanguage(lang: string): Promise<void> {
  i18n.locale = lang;
  await AsyncStorage.setItem('user-language', lang);
}

export async function loadLanguage(): Promise<string | null> {
  const lang = await AsyncStorage.getItem('user-language');
  if (lang) i18n.locale = lang;
  return lang;
}

export default i18n;

