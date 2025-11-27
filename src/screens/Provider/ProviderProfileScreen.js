import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Text, useTheme, Avatar, Button, Card, Chip, TextInput, Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import * as Animatable from 'react-native-animatable';
import { useAuth } from '../../context/AuthContext';
import { SERVICE_CATEGORIES } from '../../config/constants';

const ProviderProfileScreen = () => {
  const theme = useTheme();
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(user?.bio || 'Professional service provider with years of experience.');
  const [selectedCategories, setSelectedCategories] = useState(user?.categories || ['ride', 'home_service']);

  const handleSave = () => {
    // Save profile updates
    setIsEditing(false);
  };

  const toggleCategory = (categoryId) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter(id => id !== categoryId));
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <Animatable.View animation="fadeInDown" duration={800}>
          <View style={styles.profileHeader}>
            <TouchableOpacity style={styles.avatarContainer}>
              <Avatar.Text
                size={100}
                label={user?.name?.charAt(0) || 'P'}
                style={{ backgroundColor: theme.colors.primary }}
              />
              <View style={styles.editAvatarBadge}>
                <MaterialCommunityIcons name="camera" size={16} color="#fff" />
              </View>
            </TouchableOpacity>

            <Text variant="headlineSmall" style={styles.name}>
              {user?.name || 'Provider'}
            </Text>
            <Text variant="bodyMedium" style={styles.email}>
              {user?.email || user?.phone}
            </Text>

            <View style={styles.verifiedBadge}>
              <MaterialCommunityIcons name="check-decagram" size={20} color={theme.colors.primary} />
              <Text variant="bodyMedium" style={styles.verifiedText}>
                Verified Provider
              </Text>
            </View>
          </View>
        </Animatable.View>

        {/* Stats */}
        <Animatable.View animation="fadeInUp" duration={800} delay={200}>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={{ color: theme.colors.primary }}>
                {user?.rating || '4.8'}
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Rating
              </Text>
            </View>
            <View style={styles.dividerVertical} />
            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={{ color: theme.colors.secondary }}>
                {user?.completedJobs || '234'}
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Jobs Done
              </Text>
            </View>
            <View style={styles.dividerVertical} />
            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={{ color: theme.colors.tertiary }}>
                ₹25k
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Earned
              </Text>
            </View>
          </View>
        </Animatable.View>

        {/* Edit Toggle */}
        <Animatable.View animation="fadeInUp" duration={800} delay={300}>
          <View style={styles.editButtonContainer}>
            {!isEditing ? (
              <Button
                mode="contained"
                onPress={() => setIsEditing(true)}
                icon="pencil"
                style={styles.editButton}
              >
                Edit Profile
              </Button>
            ) : (
              <View style={styles.editActions}>
                <Button
                  mode="contained"
                  onPress={handleSave}
                  style={styles.saveButton}
                >
                  Save
                </Button>
                <Button
                  mode="outlined"
                  onPress={() => setIsEditing(false)}
                  style={styles.cancelButton}
                >
                  Cancel
                </Button>
              </View>
            )}
          </View>
        </Animatable.View>

        {/* Bio Section */}
        <Animatable.View animation="fadeInUp" duration={800} delay={400}>
          <Card style={styles.sectionCard}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="account-box" size={24} color={theme.colors.primary} />
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  About Me
                </Text>
              </View>
              {isEditing ? (
                <TextInput
                  value={bio}
                  onChangeText={setBio}
                  mode="outlined"
                  multiline
                  numberOfLines={4}
                  placeholder="Tell customers about yourself..."
                />
              ) : (
                <Text variant="bodyMedium" style={styles.bio}>
                  {bio}
                </Text>
              )}
            </Card.Content>
          </Card>
        </Animatable.View>

        {/* Services Section */}
        <Animatable.View animation="fadeInUp" duration={800} delay={500}>
          <Card style={styles.sectionCard}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="toolbox" size={24} color={theme.colors.primary} />
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  Services I Provide
                </Text>
              </View>
              <View style={styles.categoriesContainer}>
                {SERVICE_CATEGORIES.map((category) => (
                  <Chip
                    key={category.id}
                    selected={selectedCategories.includes(category.id)}
                    onPress={() => isEditing && toggleCategory(category.id)}
                    style={styles.categoryChip}
                    icon={category.icon}
                    disabled={!isEditing}
                  >
                    {category.name}
                  </Chip>
                ))}
              </View>
            </Card.Content>
          </Card>
        </Animatable.View>

        {/* Portfolio Section */}
        <Animatable.View animation="fadeInUp" duration={800} delay={600}>
          <Card style={styles.sectionCard}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="image-multiple" size={24} color={theme.colors.primary} />
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  Work Portfolio
                </Text>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <TouchableOpacity style={styles.addPhotoCard}>
                  <MaterialCommunityIcons name="plus" size={40} color="#999" />
                  <Text variant="bodySmall" style={styles.addPhotoText}>
                    Add Photos
                  </Text>
                </TouchableOpacity>
                <Image
                  source={{ uri: 'https://picsum.photos/200/200?random=1' }}
                  style={styles.portfolioImage}
                />
                <Image
                  source={{ uri: 'https://picsum.photos/200/200?random=2' }}
                  style={styles.portfolioImage}
                />
              </ScrollView>
            </Card.Content>
          </Card>
        </Animatable.View>

        {/* Reviews Section */}
        <Animatable.View animation="fadeInUp" duration={800} delay={700}>
          <Card style={styles.sectionCard}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="star" size={24} color="#FFD700" />
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  Recent Reviews
                </Text>
              </View>

              <View style={styles.reviewItem}>
                <View style={styles.reviewHeader}>
                  <Avatar.Text size={40} label="R" />
                  <View style={styles.reviewInfo}>
                    <Text variant="titleSmall">Ravi Kumar</Text>
                    <View style={styles.reviewRating}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <MaterialCommunityIcons
                          key={star}
                          name="star"
                          size={14}
                          color="#FFD700"
                        />
                      ))}
                    </View>
                  </View>
                </View>
                <Text variant="bodySmall" style={styles.reviewText}>
                  Excellent service! Very professional and completed the work on time.
                </Text>
              </View>

              <Divider style={styles.reviewDivider} />

              <View style={styles.reviewItem}>
                <View style={styles.reviewHeader}>
                  <Avatar.Text size={40} label="P" />
                  <View style={styles.reviewInfo}>
                    <Text variant="titleSmall">Priya Singh</Text>
                    <View style={styles.reviewRating}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <MaterialCommunityIcons
                          key={star}
                          name="star"
                          size={14}
                          color="#FFD700"
                        />
                      ))}
                    </View>
                  </View>
                </View>
                <Text variant="bodySmall" style={styles.reviewText}>
                  Highly recommended! Great work quality.
                </Text>
              </View>
            </Card.Content>
          </Card>
        </Animatable.View>

        {/* Settings */}
        <Animatable.View animation="fadeInUp" duration={800} delay={800}>
          <Card style={styles.sectionCard}>
            <Card.Content>
              <TouchableOpacity style={styles.settingItem}>
                <MaterialCommunityIcons name="bank" size={24} color={theme.colors.primary} />
                <Text variant="bodyLarge" style={styles.settingText}>
                  Payment Details
                </Text>
                <MaterialCommunityIcons name="chevron-right" size={24} color="#999" />
              </TouchableOpacity>

              <Divider style={styles.settingDivider} />

              <TouchableOpacity style={styles.settingItem}>
                <MaterialCommunityIcons name="clock-outline" size={24} color={theme.colors.primary} />
                <Text variant="bodyLarge" style={styles.settingText}>
                  Availability Schedule
                </Text>
                <MaterialCommunityIcons name="chevron-right" size={24} color="#999" />
              </TouchableOpacity>

              <Divider style={styles.settingDivider} />

              <TouchableOpacity style={styles.settingItem}>
                <MaterialCommunityIcons name="cog" size={24} color={theme.colors.primary} />
                <Text variant="bodyLarge" style={styles.settingText}>
                  Settings
                </Text>
                <MaterialCommunityIcons name="chevron-right" size={24} color="#999" />
              </TouchableOpacity>
            </Card.Content>
          </Card>
        </Animatable.View>

        {/* Logout */}
        <Animatable.View animation="fadeInUp" duration={800} delay={900}>
          <Button
            mode="outlined"
            onPress={logout}
            style={styles.logoutButton}
            icon="logout"
            textColor={theme.colors.error}
          >
            Logout
          </Button>
        </Animatable.View>

        <Text variant="bodySmall" style={styles.version}>
          Version 1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  profileHeader: {
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  avatarContainer: {
    position: 'relative',
  },
  editAvatarBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#6200EE',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  name: {
    fontWeight: 'bold',
    marginTop: 15,
  },
  email: {
    color: '#666',
    marginTop: 5,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  verifiedText: {
    marginLeft: 5,
    color: '#4CAF50',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginVertical: 15,
    padding: 20,
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    color: '#666',
    marginTop: 5,
  },
  dividerVertical: {
    width: 1,
    backgroundColor: '#eee',
  },
  editButtonContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  editButton: {
    borderRadius: 12,
  },
  editActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  saveButton: {
    flex: 1,
    marginRight: 8,
    borderRadius: 12,
  },
  cancelButton: {
    flex: 1,
    marginLeft: 8,
    borderRadius: 12,
  },
  sectionCard: {
    marginHorizontal: 15,
    marginBottom: 15,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontWeight: '600',
    marginLeft: 10,
  },
  bio: {
    color: '#666',
    lineHeight: 22,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  categoryChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  addPhotoCard: {
    width: 150,
    height: 150,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  addPhotoText: {
    marginTop: 8,
    color: '#999',
  },
  portfolioImage: {
    width: 150,
    height: 150,
    borderRadius: 12,
    marginRight: 10,
  },
  reviewItem: {
    marginBottom: 15,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewInfo: {
    marginLeft: 12,
  },
  reviewRating: {
    flexDirection: 'row',
    marginTop: 4,
  },
  reviewText: {
    color: '#666',
    lineHeight: 20,
    marginTop: 5,
  },
  reviewDivider: {
    marginVertical: 10,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingText: {
    flex: 1,
    marginLeft: 15,
  },
  settingDivider: {
    marginVertical: 5,
  },
  logoutButton: {
    marginHorizontal: 20,
    borderRadius: 12,
    borderColor: '#F44336',
  },
  version: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
  },
});

export default ProviderProfileScreen;



