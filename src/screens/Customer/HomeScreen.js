import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Text, useTheme, Button, Card, Chip } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Animatable from 'react-native-animatable';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { SERVICE_CATEGORIES, MOCK_PROVIDERS } from '../../config/constants';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2;

const HomeScreen = ({ navigation }) => {
  const theme = useTheme();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  // Navigate directly to map for all providers on home load
  React.useEffect(() => {
    // Optional: Auto-navigate to map on first load
    // navigation.navigate('Map', { category: null });
  }, []);

  const handleCategoryPress = (category) => {
    navigation.navigate('Map', { category });
  };

  const handleViewAllProviders = () => {
    navigation.navigate('Map', { category: null });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Animatable.View animation="fadeInDown" duration={800}>
          <Text variant="headlineMedium" style={styles.greeting}>
            Hello, {user?.name || 'User'}! 👋
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            What service do you need today?
          </Text>
        </Animatable.View>

        {/* View All Providers Button */}
        <Animatable.View animation="fadeInUp" duration={800} delay={200}>
          <Button
            mode="contained"
            onPress={handleViewAllProviders}
            style={styles.viewAllButton}
            icon="map-marker-multiple"
            contentStyle={styles.viewAllButtonContent}
          >
            View All Service Providers on Map
          </Button>
        </Animatable.View>

        {/* Quick Stats */}
        <Animatable.View animation="fadeInUp" duration={800} delay={300}>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <MaterialCommunityIcons name="account-group" size={28} color={theme.colors.primary} />
              <Text variant="headlineSmall" style={{ color: theme.colors.primary, marginTop: 8 }}>
                {MOCK_PROVIDERS.length}+
              </Text>
              <Text variant="bodySmall" style={{ color: '#666' }}>Providers</Text>
            </View>
            <View style={styles.statCard}>
              <MaterialCommunityIcons name="clock-check" size={28} color={theme.colors.secondary} />
              <Text variant="headlineSmall" style={{ color: theme.colors.secondary, marginTop: 8 }}>
                24/7
              </Text>
              <Text variant="bodySmall" style={{ color: '#666' }}>Available</Text>
            </View>
            <View style={styles.statCard}>
              <MaterialCommunityIcons name="star" size={28} color="#FFD700" />
              <Text variant="headlineSmall" style={{ color: '#FFD700', marginTop: 8 }}>
                4.7
              </Text>
              <Text variant="bodySmall" style={{ color: '#666' }}>Avg Rating</Text>
            </View>
          </View>
        </Animatable.View>

        {/* Categories Section */}
        <Text variant="titleLarge" style={styles.sectionTitle}>
          Choose a Service
        </Text>

        <View style={styles.categoriesContainer}>
          {SERVICE_CATEGORIES.map((category, index) => (
            <Animatable.View
              key={category.id}
              animation="zoomIn"
              duration={600}
              delay={400 + index * 100}
            >
              <TouchableOpacity
                onPress={() => handleCategoryPress(category)}
                activeOpacity={0.7}
              >
                <Card style={styles.categoryCard}>
                  <View style={[styles.cardGradient, { backgroundColor: category.color }]}>
                    <View style={styles.iconCircle}>
                      <MaterialCommunityIcons
                        name={category.icon}
                        size={36}
                        color={category.color}
                      />
                    </View>
                    <Text variant="titleMedium" style={styles.categoryTitle}>
                      {category.name}
                    </Text>
                    <Text variant="bodySmall" style={styles.categoryDescription}>
                      {category.description}
                    </Text>
                  </View>
                </Card>
              </TouchableOpacity>
            </Animatable.View>
          ))}
        </View>

        {/* Featured Section */}
        <Text variant="titleLarge" style={styles.sectionTitle}>
          Why Choose ServiceHub?
        </Text>

        <View style={styles.featureGrid}>
          <Animatable.View animation="fadeInUp" duration={800} delay={700} style={styles.featureItem}>
            <View style={[styles.featureIconCircle, { backgroundColor: '#E3F2FD' }]}>
              <MaterialCommunityIcons name="shield-check" size={32} color={theme.colors.primary} />
            </View>
            <Text variant="titleSmall" style={styles.featureTitle}>Verified Providers</Text>
            <Text variant="bodySmall" style={styles.featureText}>
              All service providers are verified and background checked
            </Text>
          </Animatable.View>

          <Animatable.View animation="fadeInUp" duration={800} delay={800} style={styles.featureItem}>
            <View style={[styles.featureIconCircle, { backgroundColor: '#E0F2F1' }]}>
              <MaterialCommunityIcons name="cash-multiple" size={32} color={theme.colors.secondary} />
            </View>
            <Text variant="titleSmall" style={styles.featureTitle}>Fair Pricing</Text>
            <Text variant="bodySmall" style={styles.featureText}>
              Direct connection means better prices for you
            </Text>
          </Animatable.View>

          <Animatable.View animation="fadeInUp" duration={800} delay={900} style={styles.featureItem}>
            <View style={[styles.featureIconCircle, { backgroundColor: '#FFF3E0' }]}>
              <MaterialCommunityIcons name="map-marker-radius" size={32} color={theme.colors.tertiary} />
            </View>
            <Text variant="titleSmall" style={styles.featureTitle}>Hyperlocal</Text>
            <Text variant="bodySmall" style={styles.featureText}>
              Find providers right in your neighborhood
            </Text>
          </Animatable.View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  greeting: {
    fontWeight: 'bold',
    paddingHorizontal: 20,
    paddingTop: 10,
    fontSize: 28,
  },
  subtitle: {
    color: '#666',
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 20,
    fontSize: 16,
  },
  viewAllButton: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    elevation: 4,
  },
  viewAllButtonContent: {
    paddingVertical: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  statCard: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    flex: 1,
    marginHorizontal: 5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  sectionTitle: {
    fontWeight: '600',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  categoryCard: {
    width: CARD_WIDTH,
    marginBottom: 15,
    marginHorizontal: 5,
    elevation: 4,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardGradient: {
    padding: 16,
    minHeight: 160,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },
  categoryTitle: {
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  categoryDescription: {
    color: '#fff',
    marginTop: 5,
    textAlign: 'center',
    opacity: 0.9,
  },
  featureGrid: {
    paddingHorizontal: 20,
  },
  featureIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureItem: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  featureTitle: {
    fontWeight: '600',
    marginTop: 12,
    fontSize: 16,
    textAlign: 'center',
  },
  featureText: {
    color: '#666',
    marginTop: 8,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default HomeScreen;

