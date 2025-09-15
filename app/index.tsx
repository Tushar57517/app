// app/index.tsx
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Picker } from "@react-native-picker/picker";

export default function Onboarding() {
  const router = useRouter();
  const [language, setLanguage] = useState("en");

  return (
    <View style={styles.container}>
      {/* Logo */}
      {/* <View style={styles.logoContainer}>
        <Image
          source={require("../assets/logo.png")} // replace with your logo
          style={styles.logo}
          resizeMode="contain"
        />
      </View> */}

      {/* Title */}
      <Text style={styles.title}>Brand Name</Text>
      <Text style={styles.tagline}>Your tagline goes here</Text>

      {/* Language Picker */}
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={language}
          onValueChange={(value) => setLanguage(value)}
        >
          <Picker.Item label="Select Language" value="" />
          <Picker.Item label="English" value="en" />
          <Picker.Item label="Hindi" value="hi" />
          <Picker.Item label="Spanish" value="es" />
        </Picker>
      </View>

      {/* Get Started Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/name-form")} // Navigate to Name Form screen
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2D6A4F",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logoContainer: {
    marginBottom: 20,
  },
  logo: {
    width: 120,
    height: 120,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
  },
  tagline: {
    fontSize: 16,
    fontStyle: "italic",
    color: "#D9D9D9",
    marginBottom: 30,
  },
  pickerWrapper: {
    backgroundColor: "white",
    borderRadius: 8,
    width: "100%",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#95F9C3",
    borderRadius: 8,
    paddingVertical: 15,
    paddingHorizontal: 40,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 16,
  },
});
