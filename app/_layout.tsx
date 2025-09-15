import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#4A7C59", // Your green color
        },
        headerTintColor: "#fff", // Text and back button color
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="name-form" />
      <Stack.Screen name="settings" />
    </Stack>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#4A7C59",
    padding: 20,
    paddingTop: 60, // Account for status bar
    // borderBottomLeftRadius: 20,
    // borderBottomRightRadius: 20,
  },
  headerText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
