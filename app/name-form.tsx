import { router } from 'expo-router';
import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Header */}
      {/* <View style={styles.header}>
        <Text style={styles.headerText}>← Basic Details</Text>
      </View> */}

      {/* Form */}
      <View style={styles.form}>
        <Text style={styles.label}>Name</Text>
        <TextInput style={styles.input} placeholder="Enter your name" />

        <Text style={styles.label}>Age</Text>
        <TextInput style={styles.input} placeholder="Enter your Age" />

        <Text style={styles.label}>Gender</Text>
        <View style={styles.genderRow}>
          <Text>● Male   ○ Female   ○ Other</Text>
        </View>

        <Text style={styles.label}>Emergency Contact Number</Text>
        <TextInput style={styles.input} placeholder="Enter the number" />
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={() => router.push("/dashboard")}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#4A7C59', padding: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  form: { padding: 20, flex: 1 },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 20, marginBottom: 8 },
  input: { backgroundColor: '#ddd', padding: 12, borderRadius: 8, fontSize: 16 },
  genderRow: { marginBottom: 10 },
  button: { backgroundColor: '#4A7C59', margin: 20, padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});