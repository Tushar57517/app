import { router } from 'expo-router';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
} from 'react-native';

export default function HealthDashboard() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4A7C59" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.profilePic}>
            <Image
              source={{ uri: 'https://via.placeholder.com/40x40' }}
              style={styles.profileImage}
            />
          </View>
          <Text style={styles.greeting}>Hello Ramesh</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => {router.push('/settings')}}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Health Cards */}
      <View style={styles.content}>
        {/* Heart Rate Card */}
        <TouchableOpacity style={[styles.card, styles.heartRateCard]}>
          <View style={styles.cardLeft}>
            <Text style={styles.heartIcon}>♥</Text>
            <Text style={styles.cardTitle}>HEARTRATE</Text>
          </View>
          <View style={styles.cardRight}>
            <View style={styles.valueCircle}>
              <Text style={styles.mainValue}>84</Text>
              <Text style={styles.unit}>BPM</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* SpO2 Card */}
        <TouchableOpacity style={[styles.card, styles.spo2Card]}>
          <View style={styles.cardLeft}>
            <Text style={styles.dropIcon}>💧</Text>
            <Text style={styles.cardTitle}>SPO2</Text>
          </View>
          <View style={styles.cardRight}>
            <View style={[styles.valueCircle, styles.spo2Circle]}>
              <Text style={styles.mainValue}>98</Text>
              <Text style={styles.unit}>%</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Temperature Card */}
        <TouchableOpacity style={[styles.card, styles.temperatureCard]}>
          <View style={styles.cardLeft}>
            <Text style={styles.tempIcon}>🌡️</Text>
            <Text style={styles.cardTitle}>TEMPERATURE</Text>
          </View>
          <View style={styles.cardRight}>
            <View style={[styles.valueCircle, styles.tempCircle]}>
              <Text style={styles.mainValue}>28</Text>
              <Text style={styles.unit}>°C</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {/* Bottom Indicator */}
      <View style={styles.bottomIndicator} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4A7C59',
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // borderBottomLeftRadius: 20,
    // borderBottomRightRadius: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  greeting: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    padding: 5,
  },
  bellIcon: {
    fontSize: 20,
    color: 'white',
  },
  settingsIcon: {
    fontSize: 20,
    color: 'white',
  },
  content: {
    flex: 1,
    padding: 20,
    gap: 20,
  },
  card: {
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  heartRateCard: {
    backgroundColor: '#D32F2F',
  },
  spo2Card: {
    backgroundColor: '#1976D2',
  },
  temperatureCard: {
    backgroundColor: '#F57C00',
  },
  cardLeft: {
    alignItems: 'flex-start',
  },
  heartIcon: {
    fontSize: 30,
    color: 'white',
    marginBottom: 10,
  },
  dropIcon: {
    fontSize: 30,
    color: 'white',
    marginBottom: 10,
  },
  tempIcon: {
    fontSize: 30,
    color: 'white',
    marginBottom: 10,
  },
  cardTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  cardRight: {
    alignItems: 'center',
  },
  valueCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  spo2Circle: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  tempCircle: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  mainValue: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  unit: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  bottomIndicator: {
    width: 134,
    height: 5,
    backgroundColor: '#333',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 20,
  },
});