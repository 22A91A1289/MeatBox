import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import useLocation from '../hooks/useLocation';

const LocationDebugger = ({ userId }) => {
  const {
    location,
    address,
    isLoading,
    error,
    permissionGranted,
    refreshLocation,
  } = useLocation(userId, true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Location Debug Info</Text>
      
      <View style={styles.infoRow}>
        <Text style={styles.label}>Loading:</Text>
        <Text style={styles.value}>{isLoading ? 'Yes' : 'No'}</Text>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.label}>Permission:</Text>
        <Text style={styles.value}>{permissionGranted ? 'Granted' : 'Denied'}</Text>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.label}>Error:</Text>
        <Text style={[styles.value, error && styles.errorText]}>
          {error || 'None'}
        </Text>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.label}>Address:</Text>
        <Text style={styles.value}>{address}</Text>
      </View>
      
      {location && (
        <>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Latitude:</Text>
            <Text style={styles.value}>{location.latitude?.toFixed(6)}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Longitude:</Text>
            <Text style={styles.value}>{location.longitude?.toFixed(6)}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Accuracy:</Text>
            <Text style={styles.value}>{location.accuracy?.toFixed(2)}m</Text>
          </View>
        </>
      )}
      
      <TouchableOpacity style={styles.refreshButton} onPress={refreshLocation}>
        <Text style={styles.refreshText}>Refresh Location</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f0f0f0',
    padding: 16,
    margin: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    flex: 1,
  },
  value: {
    fontSize: 14,
    color: '#333',
    flex: 2,
    textAlign: 'right',
  },
  errorText: {
    color: '#e74c3c',
  },
  refreshButton: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 6,
    marginTop: 12,
    alignItems: 'center',
  },
  refreshText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default LocationDebugger;
