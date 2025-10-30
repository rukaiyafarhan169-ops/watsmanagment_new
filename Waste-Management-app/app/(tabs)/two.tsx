
import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import i18n, { setLanguage, loadLanguage } from '../i18n';

const windowHeight = Dimensions.get('window').height;

type Language = "en" | "si" | "ta";

const texts: Record<Language, { selectLanguage: string; welcome: string }> = {
  en: {
    selectLanguage: "Select Your Language",
    welcome: "Welcome to Smart Trash",
  },
  si: {
    selectLanguage: "ඔබේ භාෂාව තෝරන්න",
    welcome: "ස්මාර්ට් බෑග් වෙත සාදරයෙන් පිළිගනිමු",
  },
  ta: {
    selectLanguage: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",
    welcome: "ஸ்மார்ட் டிராஷுக்கு வரவேற்கிறோம்",
  },
};

export default function LanguageSelection() {
  const router = useRouter();
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    (async () => {
      const savedLang = await loadLanguage();
      if (savedLang && (["en", "si", "ta"] as const).includes(savedLang as Language)) {
        setLanguageState(savedLang as Language);
        i18n.locale = savedLang;
      }
    })();
  }, []);

  const selectLanguage = async (lang: Language) => {
    await setLanguage(lang);
    setLanguageState(lang);
    i18n.locale = lang;

    if (lang === "en") {
      router.push("/en_signup");
    } else if (lang === "si") {
      router.push("/si_signup");
    } else if (lang === "ta") {
      router.push("/ta_signup");
    }
  };

  return (
    <LinearGradient
      colors={["#d9d9d9", "#999999", "#4f4f4f"]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.fullScreenGradient}
    >
      <Text style={styles.header}>Smart Trash</Text>

      <Text style={styles.title}>
        {texts[language].selectLanguage}
      </Text>

      <TouchableOpacity
        style={[styles.button, language === "en" && styles.selectedButton]}
        onPress={() => selectLanguage("en")}
      >
        <Text style={styles.buttonText}>English</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, language === "si" && styles.selectedButton]}
        onPress={() => selectLanguage("si")}
      >
        <Text style={styles.buttonText}>සිංහල</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, language === "ta" && styles.selectedButton]}
        onPress={() => selectLanguage("ta")}
      >
        <Text style={styles.buttonText}>தமிழ்</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fullScreenGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    position: "absolute",
    top: 60,
    left: 20,
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  title: {
    fontSize: 22,
    marginBottom: 30,
    fontWeight: "bold",
    color: "#333",
    marginTop: 100,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#2e7d32",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginVertical: 10,
    width: 200,
    alignItems: "center",
  },
  selectedButton: {
    backgroundColor: "#145214",
    borderWidth: 2,
    borderColor: "#fff",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "500",
  },
  selectedText: {
    marginTop: 40,
    fontSize: 18,
    color: "#2e7d32",
    textAlign: "center",
    fontWeight: "bold",
  },
});
