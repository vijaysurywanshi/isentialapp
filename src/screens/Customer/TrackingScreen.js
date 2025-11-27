import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Text, useTheme, Card, Button, Avatar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import * as Animatable from 'react-native-animatable';

const { height, width } = Dimensions.get('window');

const TrackingScreen = ({ navigation, route }) => {
  const theme = useTheme();
  const provider = route.params?.provider;

  const [userLocation, setUserLocation] = useState(null);
  const [providerLocation, setProviderLocation] = useState(provider.location);
  const [status, setStatus] = useState('On the way');
  const [eta, setEta] = useState('12 mins');

  useEffect(() => {
    getCurrentLocation();
    simulateProviderMovement();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setUserLocation({
          latitude: 28.7041,
          longitude: 77.1025,
        });
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      setUserLocation({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });
    } catch (error) {
      console.error('Error getting location:', error);
      setUserLocation({
        latitude: 28.7041,
        longitude: 77.1025,
      });
    }
  };

  const simulateProviderMovement = () => {
    // Simulate provider moving towards user
    const interval = setInterval(() => {
      setProviderLocation((prev) => ({
        latitude: prev.latitude + 0.0001,
        longitude: prev.longitude + 0.0001,
      }));
    }, 2000);

    // Cleanup
    return () => clearInterval(interval);
  };

  const getMapRegion = () => {
    if (!userLocation || !providerLocation) return null;

    const midLat = (userLocation.latitude + providerLocation.latitude) / 2;
    const midLng = (userLocation.longitude + providerLocation.longitude) / 2;
    const latDelta = Math.abs(userLocation.latitude - providerLocation.latitude) * 2.5;
    const lngDelta = Math.abs(userLocation.longitude - providerLocation.longitude) * 2.5;

    return {
      latitude: midLat,
      longitude: midLng,
      latitudeDelta: Math.max(latDelta, 0.01),
      longitudeDelta: Math.max(lngDelta, 0.01),
    };
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text variant="titleLarge" style={styles.headerTitle}>
          Live Tracking
        </Text>
      </View>

      {/* Map */}
      {userLocation && providerLocation && (
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          region={getMapRegion()}
          showsUserLocation
        >
          {/* User Marker */}
          <Marker coordinate={userLocation} title="You">
            <View style={styles.userMarker}>
              <MaterialCommunityIcons name="account" size={24} color="#fff" />
            </View>
          </Marker>

          {/* Provider Marker */}
          <Marker coordinate={providerLocation} title={provider.name}>
            <View style={styles.providerMarker}>
              <Avatar.Image size={40} source={{ uri: provider.image }} />
            </View>
          </Marker>

          {/* Route Line */}
          <Polyline
            coordinates={[userLocation, providerLocation]}
            strokeColor={theme.colors.primary}
            strokeWidth={3}
            lineDashPattern={[1]}
          />
        </MapView>
      )}

      {/* Provider Info Card */}
      <Animatable.View animation="slideInUp" duration={600} style={styles.infoCard}>
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.providerInfo}>
              <Avatar.Image size={60} source={{ uri: provider.image }} />
              <View style={styles.providerDetails}>
                <Text variant="titleMedium" style={styles.providerName}>
                  {provider.name}
                </Text>
                <View style={styles.ratingContainer}>
                  <MaterialCommunityIcons name="star" size={16} color="#FFD700" />
                  <Text variant="bodyMedium" style={styles.rating}>
                    {provider.rating}
                  </Text>
                </View>
              </View>
              <View style={styles.statusContainer}>
                <MaterialCommunityIcons
                  name="clock-outline"
                  size={24}
                  color={theme.colors.primary}
                />
                <Text variant="titleLarge" style={styles.eta}>
                  {eta}
                </Text>
                <Text variant="bodySmall" style={styles.etaLabel}>
                  ETA
                </Text>
              </View>
            </View>

            <View style={styles.statusRow}>
              <View style={styles.statusIndicator}>
                <MaterialCommunityIcons
                  name="circle"
                  size={12}
                  color="#4CAF50"
                  style={styles.statusDot}
                />
                <Text variant="bodyMedium" style={styles.statusText}>
                  {status}
                </Text>
              </View>
            </View>

            <View style={styles.actionButtons}>
              <Button
                mode="contained"
                onPress={() => {}}
                style={styles.callButton}
                icon="phone"
              >
                Call
              </Button>
              <Button
                mode="outlined"
                onPress={() => {}}
                style={styles.messageButton}
                icon="message"
              >
                Message
              </Button>
            </View>
          </Card.Content>
        </Card>
      </Animatable.View>

      {/* Status Steps */}
      <Animatable.View animation="fadeIn" duration={800} delay={400} style={styles.stepsContainer}>
        <View style={styles.step}>
          <View style={[styles.stepCircle, styles.stepCompleted]}>
            <MaterialCommunityIcons name="check" size={16} color="#fff" />
          </View>
          <Text variant="bodySmall" style={styles.stepText}>
            Confirmed
          </Text>
        </View>

        <View style={styles.stepLine} />

        <View style={styles.step}>
          <View style={[styles.stepCircle, styles.stepActive]}>
            <MaterialCommunityIcons name="truck" size={16} color="#fff" />
          </View>
          <Text variant="bodySmall" style={styles.stepText}>
            On the way
          </Text>
        </View>

        <View style={styles.stepLine} />

        <View style={styles.step}>
          <View style={styles.stepCircle}>
            <MaterialCommunityIcons name="map-marker-check" size={16} color="#999" />
          </View>
          <Text variant="bodySmall" style={styles.stepText}>
            Arrived
          </Text>
        </View>
      </Animatable.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#6200EE',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 15,
  },
  map: {
    flex: 1,
  },
  userMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  providerMarker: {
    borderWidth: 3,
    borderColor: '#6200EE',
    borderRadius: 20,
  },
  infoCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  card: {
    margin: 15,
    elevation: 8,
  },
  providerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  providerDetails: {
    marginLeft: 15,
    flex: 1,
  },
  providerName: {
    fontWeight: 'bold',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  rating: {
    marginLeft: 5,
    fontWeight: '600',
  },
  statusContainer: {
    alignItems: 'center',
  },
  eta: {
    fontWeight: 'bold',
    color: '#6200EE',
  },
  etaLabel: {
    color: '#666',
  },
  statusRow: {
    marginBottom: 15,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    marginRight: 8,
  },
  statusText: {
    color: '#4CAF50',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  callButton: {
    flex: 1,
    marginRight: 8,
    borderRadius: 12,
  },
  messageButton: {
    flex: 1,
    marginLeft: 8,
    borderRadius: 12,
  },
  stepsContainer: {
    position: 'absolute',
    top: 80,
    left: 20,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 4,
  },
  step: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  stepCompleted: {
    backgroundColor: '#4CAF50',
  },
  stepActive: {
    backgroundColor: '#6200EE',
  },
  stepText: {
    color: '#666',
    fontSize: 10,
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 5,
  },
});

export default TrackingScreen;



