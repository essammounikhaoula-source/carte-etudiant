import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Image
            source={require('./assets/emsi.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.titleContainer}>
            <Text style={styles.appTitle}>Student Card App</Text>
            <Text style={styles.schoolName}>EMSI CENTRE</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.info}>
          <View style={styles.row}>
            <Text style={styles.label}>Nom : </Text>
            <Text style={styles.value}>TENSAOUI</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Prénom : </Text>
            <Text style={styles.value}>ALI</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Année universitaire : </Text>
            <Text style={styles.value}>2025 / 2026</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginRight: 15,
  },
  titleContainer: {
    flex: 1,
  },
  appTitle: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 4,
  },
  schoolName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0066cc',
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginBottom: 20,
  },
  info: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 15,
    color: '#666666',
    fontWeight: '500',
  },
  value: {
    fontSize: 15,
    color: '#0066cc',
    fontWeight: 'bold',
    },
});
