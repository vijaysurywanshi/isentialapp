import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Linking, Image, Dimensions } from 'react-native';
import { Text, useTheme, Button, Card, Chip, Divider, Avatar, Modal, Portal } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import * as Animatable from 'react-native-animatable';

const { width } = Dimensions.get('window');

const ProviderProfileScreen = ({ navigation, route }) => {
  const theme = useTheme();
  const provider = route.params?.provider;
  const [showContactModal, setShowContactModal] = useState(false);

  const handleCall = () => {
    Linking.openURL(`tel:${provider.phone}`);
    setShowContactModal(false);
  };

  const handleStartTracking = () => {
    setShowContactModal(false);
    navigation.navigate('Tracking', { provider });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text variant="titleLarge" style={styles.headerTitle}>
          Provider Profile
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <Animatable.View animation="fadeInDown" duration={800}>
          <Card style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <Avatar.Image
                size={80}
                source={{ uri: provider.image }}
                style={styles.avatar}
              />
              <View style={styles.profileInfo}>
                <View style={styles.nameContainer}>
                  <Text variant="headlineSmall" style={styles.name}>
                    {provider.name}
                  </Text>
                  {provider.verified && (
                    <MaterialCommunityIcons
                      name="check-decagram"
                      size={24}
                      color={theme.colors.primary}
                    />
                  )}
                </View>
                <View style={styles.ratingContainer}>
                  <MaterialCommunityIcons name="star" size={20} color="#FFD700" />
                  <Text variant="titleMedium" style={styles.rating}>
                    {provider.rating}
                  </Text>
                  <Text variant="bodyMedium" style={styles.jobs}>
                    ({provider.completedJobs} jobs)
                  </Text>
                </View>
                <Text variant="bodyMedium" style={styles.availability}>
                  {provider.availability}
                </Text>
              </View>
            </View>
          </Card>
        </Animatable.View>

        {/* Bio Section */}
        <Animatable.View animation="fadeInUp" duration={800} delay={200}>
          <Card style={styles.sectionCard}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="account-box" size={24} color={theme.colors.primary} />
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  About
                </Text>
              </View>
              <Text variant="bodyMedium" style={styles.bio}>
                {provider.bio}
              </Text>
            </Card.Content>
          </Card>
        </Animatable.View>

        {/* Skills Section */}
        <Animatable.View animation="fadeInUp" duration={800} delay={300}>
          <Card style={styles.sectionCard}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="toolbox" size={24} color={theme.colors.primary} />
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  Skills & Services
                </Text>
              </View>
              <View style={styles.skillsContainer}>
                {provider.skills.map((skill, index) => (
                  <Chip key={index} style={styles.skillChip} textStyle={styles.skillText}>
                    {skill}
                  </Chip>
                ))}
              </View>
            </Card.Content>
          </Card>
        </Animatable.View>

        {/* Portfolio Section (if available) */}
        {provider.portfolio && (
          <Animatable.View animation="fadeInUp" duration={800} delay={400}>
            <Card style={styles.sectionCard}>
              <Card.Content>
                <View style={styles.sectionHeader}>
                  <MaterialCommunityIcons name="image-multiple" size={24} color={theme.colors.primary} />
                  <Text variant="titleMedium" style={styles.sectionTitle}>
                    Work Portfolio
                  </Text>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {provider.portfolio.map((imageUrl, index) => (
                    <Image
                      key={index}
                      source={{ uri: imageUrl }}
                      style={styles.portfolioImage}
                    />
                  ))}
                </ScrollView>
              </Card.Content>
            </Card>
          </Animatable.View>
        )}

        {/* Menu Section (for food providers) */}
        {provider.menu && (
          <Animatable.View animation="fadeInUp" duration={800} delay={400}>
            <Card style={styles.sectionCard}>
              <Card.Content>
                <View style={styles.sectionHeader}>
                  <MaterialCommunityIcons name="food" size={24} color={theme.colors.primary} />
                  <Text variant="titleMedium" style={styles.sectionTitle}>
                    Menu
                  </Text>
                </View>
                {provider.menu.map((item, index) => (
                  <Text key={index} variant="bodyMedium" style={styles.menuItem}>
                    • {item}
                  </Text>
                ))}
              </Card.Content>
            </Card>
          </Animatable.View>
        )}

        {/* Details Section */}
        <Animatable.View animation="fadeInUp" duration={800} delay={500}>
          <Card style={styles.sectionCard}>
            <Card.Content>
              <View style={styles.detailRow}>
                <MaterialCommunityIcons name="cash" size={24} color={theme.colors.primary} />
                <View style={styles.detailContent}>
                  <Text variant="bodySmall" style={styles.detailLabel}>
                    Price Range
                  </Text>
                  <Text variant="titleSmall" style={styles.detailValue}>
                    {provider.priceRange}
                  </Text>
                </View>
              </View>

              <Divider style={styles.divider} />

              <View style={styles.detailRow}>
                <MaterialCommunityIcons name="translate" size={24} color={theme.colors.primary} />
                <View style={styles.detailContent}>
                  <Text variant="bodySmall" style={styles.detailLabel}>
                    Languages
                  </Text>
                  <Text variant="titleSmall" style={styles.detailValue}>
                    {provider.languages.join(', ')}
                  </Text>
                </View>
              </View>

              <Divider style={styles.divider} />

              <View style={styles.detailRow}>
                <MaterialCommunityIcons name="map-marker" size={24} color={theme.colors.primary} />
                <View style={styles.detailContent}>
                  <Text variant="bodySmall" style={styles.detailLabel}>
                    Location
                  </Text>
                  <Text variant="titleSmall" style={styles.detailValue}>
                    Nearby (within 2 km)
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        </Animatable.View>
      </ScrollView>

      {/* Contact Button */}
      <Animatable.View animation="fadeInUp" duration={800} delay={600} style={styles.footer}>
        <Button
          mode="contained"
          onPress={() => setShowContactModal(true)}
          style={styles.contactButton}
          contentStyle={styles.buttonContent}
          icon="phone"
        >
          Contact Provider
        </Button>
      </Animatable.View>

      {/* Contact Modal */}
      <Portal>
        <Modal
          visible={showContactModal}
          onDismiss={() => setShowContactModal(false)}
          contentContainerStyle={styles.modalContent}
        >
          <Text variant="headlineSmall" style={styles.modalTitle}>
            Contact {provider.name}
          </Text>
          <Text variant="bodyMedium" style={styles.modalText}>
            Choose how you'd like to proceed:
          </Text>

          <Button
            mode="contained"
            onPress={handleCall}
            style={styles.modalButton}
            icon="phone"
          >
            Call Now
          </Button>

          <Button
            mode="outlined"
            onPress={handleStartTracking}
            style={styles.modalButton}
            icon="map-marker-path"
          >
            Start Service & Track
          </Button>

          <Button
            mode="text"
            onPress={() => setShowContactModal(false)}
            style={styles.modalButton}
          >
            Cancel
          </Button>
        </Modal>
      </Portal>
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
  scrollContent: {
    paddingBottom: 100,
  },
  profileCard: {
    margin: 15,
    elevation: 4,
  },
  profileHeader: {
    flexDirection: 'row',
    padding: 20,
  },
  avatar: {
    backgroundColor: '#ddd',
  },
  profileInfo: {
    marginLeft: 15,
    flex: 1,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    fontWeight: 'bold',
    marginRight: 8,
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
  jobs: {
    color: '#666',
    marginLeft: 5,
  },
  availability: {
    color: '#4CAF50',
    marginTop: 5,
    fontWeight: '500',
  },
  sectionCard: {
    marginHorizontal: 15,
    marginBottom: 15,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '600',
    marginLeft: 10,
  },
  bio: {
    color: '#666',
    lineHeight: 22,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  skillText: {
    fontSize: 12,
  },
  portfolioImage: {
    width: 150,
    height: 150,
    borderRadius: 12,
    marginRight: 10,
  },
  menuItem: {
    color: '#666',
    marginBottom: 8,
    lineHeight: 22,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailContent: {
    marginLeft: 15,
    flex: 1,
  },
  detailLabel: {
    color: '#666',
  },
  detailValue: {
    fontWeight: '600',
    marginTop: 2,
  },
  divider: {
    marginVertical: 15,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  contactButton: {
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 25,
    marginHorizontal: 20,
    borderRadius: 20,
  },
  modalTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    color: '#666',
    marginBottom: 20,
  },
  modalButton: {
    marginBottom: 12,
    borderRadius: 12,
  },
});

export default ProviderProfileScreen;


