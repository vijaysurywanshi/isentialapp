import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { Text, useTheme, Card, Switch, Button, Avatar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import * as Animatable from 'react-native-animatable';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');

const ProviderDashboardScreen = () => {
  const theme = useTheme();
  const { user } = useAuth();
  const [isAvailable, setIsAvailable] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Animatable.View animation="fadeInDown" duration={800}>
          <View style={styles.header}>
            <View>
              <Text variant="headlineSmall" style={styles.greeting}>
                Welcome back! 👋
              </Text>
              <Text variant="bodyLarge" style={styles.name}>
                {user?.name}
              </Text>
            </View>
            <Avatar.Text
              size={50}
              label={user?.name?.charAt(0) || 'P'}
              style={{ backgroundColor: theme.colors.primary }}
            />
          </View>
        </Animatable.View>

        {/* Availability Toggle */}
        <Animatable.View animation="fadeInUp" duration={800} delay={200}>
          <Card style={[styles.availabilityCard, { backgroundColor: isAvailable ? '#4CAF50' : '#999' }]}>
            <View style={styles.availabilityGradient}>
              <View style={styles.availabilityContent}>
                <View>
                  <Text variant="titleLarge" style={styles.availabilityTitle}>
                    {isAvailable ? 'You are Online' : 'You are Offline'}
                  </Text>
                  <Text variant="bodyMedium" style={styles.availabilitySubtitle}>
                    {isAvailable ? 'Customers can see you' : 'Turn on to receive jobs'}
                  </Text>
                </View>
                <Switch
                  value={isAvailable}
                  onValueChange={setIsAvailable}
                  color="#fff"
                />
              </View>
            </View>
          </Card>
        </Animatable.View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <Animatable.View animation="zoomIn" duration={600} delay={300}>
            <Card style={styles.statCard}>
              <Card.Content style={styles.statContent}>
                <MaterialCommunityIcons name="cash" size={40} color={theme.colors.primary} />
                <Text variant="headlineMedium" style={styles.statValue}>
                  ₹12.5k
                </Text>
                <Text variant="bodyMedium" style={styles.statLabel}>
                  This Month
                </Text>
              </Card.Content>
            </Card>
          </Animatable.View>

          <Animatable.View animation="zoomIn" duration={600} delay={400}>
            <Card style={styles.statCard}>
              <Card.Content style={styles.statContent}>
                <MaterialCommunityIcons name="briefcase-check" size={40} color={theme.colors.secondary} />
                <Text variant="headlineMedium" style={styles.statValue}>
                  23
                </Text>
                <Text variant="bodyMedium" style={styles.statLabel}>
                  Completed
                </Text>
              </Card.Content>
            </Card>
          </Animatable.View>

          <Animatable.View animation="zoomIn" duration={600} delay={500}>
            <Card style={styles.statCard}>
              <Card.Content style={styles.statContent}>
                <MaterialCommunityIcons name="star" size={40} color="#FFD700" />
                <Text variant="headlineMedium" style={styles.statValue}>
                  4.8
                </Text>
                <Text variant="bodyMedium" style={styles.statLabel}>
                  Rating
                </Text>
              </Card.Content>
            </Card>
          </Animatable.View>

          <Animatable.View animation="zoomIn" duration={600} delay={600}>
            <Card style={styles.statCard}>
              <Card.Content style={styles.statContent}>
                <MaterialCommunityIcons name="clock-outline" size={40} color={theme.colors.tertiary} />
                <Text variant="headlineMedium" style={styles.statValue}>
                  3
                </Text>
                <Text variant="bodyMedium" style={styles.statLabel}>
                  Pending
                </Text>
              </Card.Content>
            </Card>
          </Animatable.View>
        </View>

        {/* Recent Activity */}
        <Text variant="titleLarge" style={styles.sectionTitle}>
          Recent Activity
        </Text>

        <Animatable.View animation="fadeInUp" duration={800} delay={700}>
          <Card style={styles.activityCard}>
            <Card.Content>
              <View style={styles.activityItem}>
                <View style={[styles.activityDot, { backgroundColor: '#4CAF50' }]} />
                <View style={styles.activityContent}>
                  <Text variant="bodyLarge" style={styles.activityTitle}>
                    Job Completed
                  </Text>
                  <Text variant="bodySmall" style={styles.activityText}>
                    Painting service for Ravi Kumar
                  </Text>
                  <Text variant="bodySmall" style={styles.activityTime}>
                    2 hours ago
                  </Text>
                </View>
                <Text variant="titleMedium" style={styles.activityAmount}>
                  +₹450
                </Text>
              </View>
            </Card.Content>
          </Card>
        </Animatable.View>

        <Animatable.View animation="fadeInUp" duration={800} delay={800}>
          <Card style={styles.activityCard}>
            <Card.Content>
              <View style={styles.activityItem}>
                <View style={[styles.activityDot, { backgroundColor: '#2196F3' }]} />
                <View style={styles.activityContent}>
                  <Text variant="bodyLarge" style={styles.activityTitle}>
                    New Job Request
                  </Text>
                  <Text variant="bodySmall" style={styles.activityText}>
                    Plumbing work from Priya Singh
                  </Text>
                  <Text variant="bodySmall" style={styles.activityTime}>
                    5 hours ago
                  </Text>
                </View>
                <Button mode="contained" compact>
                  View
                </Button>
              </View>
            </Card.Content>
          </Card>
        </Animatable.View>

        <Animatable.View animation="fadeInUp" duration={800} delay={900}>
          <Card style={styles.activityCard}>
            <Card.Content>
              <View style={styles.activityItem}>
                <View style={[styles.activityDot, { backgroundColor: '#FFD700' }]} />
                <View style={styles.activityContent}>
                  <Text variant="bodyLarge" style={styles.activityTitle}>
                    New Review
                  </Text>
                  <Text variant="bodySmall" style={styles.activityText}>
                    5 star rating from Amit Sharma
                  </Text>
                  <Text variant="bodySmall" style={styles.activityTime}>
                    1 day ago
                  </Text>
                </View>
                <View style={styles.ratingBadge}>
                  <MaterialCommunityIcons name="star" size={16} color="#FFD700" />
                  <Text variant="bodySmall">5.0</Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        </Animatable.View>

        {/* Quick Actions */}
        <Text variant="titleLarge" style={styles.sectionTitle}>
          Quick Actions
        </Text>

        <View style={styles.quickActionsGrid}>
          <Animatable.View animation="zoomIn" duration={600} delay={1000}>
            <TouchableOpacity style={styles.quickActionCard}>
              <MaterialCommunityIcons name="calendar-plus" size={32} color={theme.colors.primary} />
              <Text variant="bodyMedium" style={styles.quickActionText}>
                Set Schedule
              </Text>
            </TouchableOpacity>
          </Animatable.View>

          <Animatable.View animation="zoomIn" duration={600} delay={1100}>
            <TouchableOpacity style={styles.quickActionCard}>
              <MaterialCommunityIcons name="chart-line" size={32} color={theme.colors.secondary} />
              <Text variant="bodyMedium" style={styles.quickActionText}>
                View Analytics
              </Text>
            </TouchableOpacity>
          </Animatable.View>

          <Animatable.View animation="zoomIn" duration={600} delay={1200}>
            <TouchableOpacity style={styles.quickActionCard}>
              <MaterialCommunityIcons name="account-edit" size={32} color={theme.colors.tertiary} />
              <Text variant="bodyMedium" style={styles.quickActionText}>
                Edit Profile
              </Text>
            </TouchableOpacity>
          </Animatable.View>

          <Animatable.View animation="zoomIn" duration={600} delay={1300}>
            <TouchableOpacity style={styles.quickActionCard}>
              <MaterialCommunityIcons name="cog" size={32} color="#999" />
              <Text variant="bodyMedium" style={styles.quickActionText}>
                Settings
              </Text>
            </TouchableOpacity>
          </Animatable.View>
        </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  greeting: {
    fontWeight: 'bold',
  },
  name: {
    color: '#666',
    marginTop: 5,
  },
  availabilityCard: {
    margin: 15,
    elevation: 4,
    overflow: 'hidden',
  },
  availabilityGradient: {
    padding: 20,
  },
  availabilityContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  availabilityTitle: {
    color: '#fff',
    fontWeight: 'bold',
  },
  availabilitySubtitle: {
    color: '#fff',
    opacity: 0.9,
    marginTop: 5,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  statCard: {
    width: (width - 45) / 2,
    margin: 5,
    elevation: 2,
  },
  statContent: {
    alignItems: 'center',
    paddingVertical: 15,
  },
  statValue: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  statLabel: {
    color: '#666',
    marginTop: 5,
  },
  sectionTitle: {
    fontWeight: '600',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 15,
  },
  activityCard: {
    marginHorizontal: 15,
    marginBottom: 10,
    elevation: 2,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontWeight: '600',
  },
  activityText: {
    color: '#666',
    marginTop: 2,
  },
  activityTime: {
    color: '#999',
    marginTop: 2,
    fontSize: 11,
  },
  activityAmount: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (width - 45) / 2,
    backgroundColor: '#fff',
    margin: 5,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  quickActionText: {
    marginTop: 10,
    textAlign: 'center',
  },
});

export default ProviderDashboardScreen;

