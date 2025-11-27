import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { Text, useTheme, FAB, Chip, Portal, Modal, Button, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Circle, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { MOCK_PROVIDERS, RADIUS_OPTIONS, SERVICE_CATEGORIES, generateProvidersNearLocation } from '../../config/constants';
import * as Animatable from 'react-native-animatable';

const { height } = Dimensions.get('window');

const MapScreen = ({ navigation, route }) => {
  const theme = useTheme();
  const category = route.params?.category;

  const [location, setLocation] = useState(null);
  const [radius, setRadius] = useState(10000); // Changed to 10km default
  const [showRadiusModal, setShowRadiusModal] = useState(false);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [filteredProviders, setFilteredProviders] = useState([]);
  const [showProviderList, setShowProviderList] = useState(false);
  const [allProviders, setAllProviders] = useState(MOCK_PROVIDERS);
  const mapRef = React.useRef(null);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  useEffect(() => {
    filterProviders();
  }, [category, selectedSubcategory, location, radius, allProviders]);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      let userLocation = null;

      if (status !== 'granted') {
        // Default to Delhi location
        userLocation = {
          latitude: 28.7041,
          longitude: 77.1025,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        };
      } else {
        const currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        }).catch(() => null);
        
        if (currentLocation) {
          userLocation = {
            latitude: currentLocation.coords.latitude,
            longitude: currentLocation.coords.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          };
        } else {
          // Fallback to default location
          userLocation = {
            latitude: 28.7041,
            longitude: 77.1025,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          };
        }
      }

      setLocation(userLocation);

      // Generate local providers near user's location
      const localProviders = generateProvidersNearLocation(
        userLocation.latitude,
        userLocation.longitude,
        100
      );

      // Combine with existing providers from other cities
      setAllProviders([...localProviders, ...MOCK_PROVIDERS]);
    } catch (error) {
      // Fallback to default location
      const defaultLocation = {
        latitude: 28.7041,
        longitude: 77.1025,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
      setLocation(defaultLocation);

      // Generate local providers for default location
      const localProviders = generateProvidersNearLocation(
        defaultLocation.latitude,
        defaultLocation.longitude,
        100
      );
      setAllProviders([...localProviders, ...MOCK_PROVIDERS]);
    }
  };

  // Calculate distance between two coordinates in meters
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in meters
  };

  const filterProviders = () => {
    if (!location || allProviders.length === 0) return;

    let filtered = allProviders;
    
    // Only filter by category if category is provided
    if (category && category.id) {
      filtered = filtered.filter(provider => provider.category === category.id);
      
      if (selectedSubcategory) {
        filtered = filtered.filter(provider => provider.subcategory === selectedSubcategory);
      }
    }

    // Filter by radius (distance from current location)
    filtered = filtered.filter(provider => {
      const distance = calculateDistance(
        location.latitude,
        location.longitude,
        provider.location.latitude,
        provider.location.longitude
      );
      return distance <= radius;
    });

    setFilteredProviders(filtered);
  };

  const handleMarkerPress = (provider) => {
    navigation.navigate('ProviderProfile', { provider });
  };

  const getMarkerColor = () => {
    return category?.color || theme.colors.primary;
  };

  const fitAllMarkers = () => {
    if (filteredProviders.length > 0 && mapRef.current && location) {
      const coordinates = filteredProviders.map(p => p.location);
      coordinates.push({ latitude: location.latitude, longitude: location.longitude });
      
      mapRef.current.fitToCoordinates(coordinates, {
        edgePadding: { top: 100, right: 50, bottom: 300, left: 50 },
        animated: true,
      });
    }
  };

  useEffect(() => {
    if (filteredProviders.length > 0 && mapRef.current) {
      // Auto-fit markers when providers change
      setTimeout(() => fitAllMarkers(), 500);
    }
  }, [filteredProviders]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={[styles.header, { backgroundColor: category?.color || theme.colors.primary }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text variant="titleLarge" style={styles.headerTitle}>
            {category?.name || 'All Service Providers'}
          </Text>
          <Text variant="bodySmall" style={styles.headerSubtitle}>
            {filteredProviders.length} providers • {radius / 1000} km radius
          </Text>
        </View>
        <MaterialCommunityIcons 
          name={category?.icon || 'map-marker-multiple'} 
          size={28} 
          color="#fff" 
          style={styles.headerIcon}
        />
      </View>

      {/* Subcategories */}
      {category?.subcategories && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.subcategoryContainer}
          contentContainerStyle={styles.subcategoryContent}
        >
          <Chip
            selected={!selectedSubcategory}
            onPress={() => setSelectedSubcategory(null)}
            style={styles.chip}
          >
            All
          </Chip>
          {category.subcategories.map((sub) => (
            <Chip
              key={sub}
              selected={selectedSubcategory === sub}
              onPress={() => setSelectedSubcategory(sub)}
              style={styles.chip}
            >
              {sub}
            </Chip>
          ))}
        </ScrollView>
      )}

      {/* Map */}
      {location && (
        <MapView
          ref={mapRef}
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          initialRegion={location}
          showsUserLocation
          showsMyLocationButton
        >
          {/* Radius Circle */}
          <Circle
            center={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            radius={radius}
            fillColor="rgba(98, 0, 238, 0.1)"
            strokeColor="rgba(98, 0, 238, 0.3)"
            strokeWidth={2}
          />

          {/* Provider Markers */}
          {filteredProviders.map((provider) => {
            const providerCategory = SERVICE_CATEGORIES.find(cat => cat.id === provider.category);
            return (
              <Marker
                key={provider.id}
                coordinate={provider.location}
                onPress={() => handleMarkerPress(provider)}
                title={provider.name}
                description={provider.category}
              >
                <View style={[styles.markerContainer, { backgroundColor: providerCategory?.color || theme.colors.primary }]}>
                  <MaterialCommunityIcons 
                    name={providerCategory?.icon || 'account'} 
                    size={24} 
                    color="#fff" 
                  />
                </View>
              </Marker>
            );
          })}
        </MapView>
      )}

      {/* Provider List Toggle FAB */}
      <FAB
        icon={showProviderList ? 'map' : 'format-list-bulleted'}
        style={[styles.listFab, { backgroundColor: theme.colors.secondary }]}
        onPress={() => setShowProviderList(!showProviderList)}
        color="#fff"
        small
      />

      {/* Radius FAB */}
      <FAB
        icon="map-marker-radius"
        label={`${radius / 1000} km`}
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => setShowRadiusModal(true)}
        color="#fff"
      />

      {/* Provider List Bottom Sheet */}
      {showProviderList && (
        <Animatable.View 
          animation="slideInUp" 
          duration={300}
          style={styles.bottomSheet}
        >
          <View style={styles.bottomSheetHeader}>
            <Text variant="titleMedium" style={styles.bottomSheetTitle}>
              {filteredProviders.length} Providers Found
            </Text>
            <TouchableOpacity onPress={() => setShowProviderList(false)}>
              <MaterialCommunityIcons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.providerListScroll}>
            {filteredProviders.map((provider) => {
              const providerCategory = SERVICE_CATEGORIES.find(cat => cat.id === provider.category);
              return (
                <TouchableOpacity
                  key={provider.id}
                  onPress={() => handleMarkerPress(provider)}
                  style={styles.providerCard}
                >
                  <View style={[styles.providerIcon, { backgroundColor: providerCategory?.color || theme.colors.primary }]}>
                    <MaterialCommunityIcons 
                      name={providerCategory?.icon || 'account'} 
                      size={28} 
                      color="#fff" 
                    />
                  </View>
                  <View style={styles.providerInfo}>
                    <View style={styles.providerHeader}>
                      <Text variant="titleSmall" style={styles.providerName}>
                        {provider.name}
                      </Text>
                      {provider.verified && (
                        <MaterialCommunityIcons name="check-decagram" size={16} color="#4CAF50" />
                      )}
                    </View>
                    <Text variant="bodySmall" style={styles.providerSubcategory}>
                      {provider.subcategory || providerCategory?.name}
                    </Text>
                    <View style={styles.providerMeta}>
                      <View style={styles.ratingBadge}>
                        <MaterialCommunityIcons name="star" size={14} color="#FFD700" />
                        <Text variant="bodySmall" style={styles.ratingText}>{provider.rating}</Text>
                      </View>
                      <Text variant="bodySmall" style={styles.jobsText}>
                        {provider.completedJobs} jobs
                      </Text>
                      <View style={[styles.statusBadge, { backgroundColor: provider.availability === 'Available' ? '#E8F5E9' : '#FFF3E0' }]}>
                        <Text variant="bodySmall" style={{ color: provider.availability === 'Available' ? '#4CAF50' : '#FF9800', fontSize: 11 }}>
                          {provider.availability}
                        </Text>
                      </View>
                    </View>
                    <Text variant="bodySmall" style={styles.priceRange}>
                      {provider.priceRange}
                    </Text>
                  </View>
                  <MaterialCommunityIcons name="chevron-right" size={24} color="#666" />
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </Animatable.View>
      )}

      {/* Radius Selection Modal */}
      <Portal>
        <Modal
          visible={showRadiusModal}
          onDismiss={() => setShowRadiusModal(false)}
          contentContainerStyle={styles.modalContent}
        >
          <Text variant="titleLarge" style={styles.modalTitle}>
            Select Search Radius
          </Text>
          {RADIUS_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.value}
              onPress={() => {
                setRadius(option.value);
                setShowRadiusModal(false);
              }}
              style={styles.radiusOption}
            >
              <Text variant="bodyLarge">{option.label}</Text>
              {radius === option.value && (
                <MaterialCommunityIcons
                  name="check-circle"
                  size={24}
                  color={theme.colors.primary}
                />
              )}
            </TouchableOpacity>
          ))}
        </Modal>
      </Portal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  backButton: {
    padding: 5,
  },
  headerContent: {
    marginLeft: 15,
    flex: 1,
  },
  headerTitle: {
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    color: '#fff',
    opacity: 0.9,
    marginTop: 2,
  },
  headerIcon: {
    opacity: 0.8,
  },
  subcategoryContainer: {
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  subcategoryContent: {
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  chip: {
    marginRight: 8,
    elevation: 1,
  },
  map: {
    flex: 1,
  },
  markerContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    borderWidth: 3,
    borderColor: '#fff',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  listFab: {
    position: 'absolute',
    bottom: 90,
    right: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 16,
  },
  modalTitle: {
    fontWeight: 'bold',
    marginBottom: 20,
  },
  radiusOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.6,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  bottomSheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  bottomSheetTitle: {
    fontWeight: 'bold',
  },
  providerListScroll: {
    flex: 1,
  },
  providerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  providerIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  providerInfo: {
    flex: 1,
  },
  providerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  providerName: {
    fontWeight: 'bold',
    marginRight: 6,
  },
  providerSubcategory: {
    color: '#666',
    marginBottom: 6,
  },
  providerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  ratingText: {
    marginLeft: 2,
    fontSize: 12,
    fontWeight: 'bold',
  },
  jobsText: {
    color: '#666',
    fontSize: 12,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  priceRange: {
    color: '#4CAF50',
    fontWeight: '600',
    fontSize: 12,
  },
});

export default MapScreen;

