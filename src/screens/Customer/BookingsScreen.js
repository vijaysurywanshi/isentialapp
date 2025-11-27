import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, useTheme, Card, Chip, Avatar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import * as Animatable from 'react-native-animatable';

const MOCK_BOOKINGS = [
  {
    id: '1',
    provider: {
      name: 'Rajesh Kumar',
      image: 'https://i.pravatar.cc/150?img=12',
      category: 'Ride',
    },
    status: 'completed',
    date: '2024-11-14',
    time: '10:30 AM',
    amount: '₹150',
  },
  {
    id: '2',
    provider: {
      name: 'Amit Sharma',
      image: 'https://i.pravatar.cc/150?img=13',
      category: 'Painter',
    },
    status: 'ongoing',
    date: '2024-11-16',
    time: '2:00 PM',
    amount: '₹450',
  },
  {
    id: '3',
    provider: {
      name: 'Sunita Devi',
      image: 'https://i.pravatar.cc/150?img=24',
      category: 'Food',
    },
    status: 'completed',
    date: '2024-11-15',
    time: '7:30 PM',
    amount: '₹60',
  },
];

const BookingsScreen = () => {
  const theme = useTheme();
  const [filter, setFilter] = useState('all');

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#4CAF50';
      case 'ongoing':
        return '#2196F3';
      case 'cancelled':
        return '#F44336';
      default:
        return '#999';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'check-circle';
      case 'ongoing':
        return 'clock-outline';
      case 'cancelled':
        return 'close-circle';
      default:
        return 'help-circle';
    }
  };

  const filteredBookings = filter === 'all'
    ? MOCK_BOOKINGS
    : MOCK_BOOKINGS.filter(b => b.status === filter);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.headerTitle}>
          My Bookings
        </Text>
      </View>

      {/* Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        <Chip
          selected={filter === 'all'}
          onPress={() => setFilter('all')}
          style={styles.filterChip}
        >
          All
        </Chip>
        <Chip
          selected={filter === 'ongoing'}
          onPress={() => setFilter('ongoing')}
          style={styles.filterChip}
        >
          Ongoing
        </Chip>
        <Chip
          selected={filter === 'completed'}
          onPress={() => setFilter('completed')}
          style={styles.filterChip}
        >
          Completed
        </Chip>
        <Chip
          selected={filter === 'cancelled'}
          onPress={() => setFilter('cancelled')}
          style={styles.filterChip}
        >
          Cancelled
        </Chip>
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {filteredBookings.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="calendar-blank" size={80} color="#ccc" />
            <Text variant="titleMedium" style={styles.emptyText}>
              No bookings found
            </Text>
          </View>
        ) : (
          filteredBookings.map((booking, index) => (
            <Animatable.View
              key={booking.id}
              animation="fadeInUp"
              duration={600}
              delay={index * 100}
            >
              <Card style={styles.bookingCard}>
                <Card.Content>
                  <View style={styles.bookingHeader}>
                    <View style={styles.providerInfo}>
                      <Avatar.Image
                        size={50}
                        source={{ uri: booking.provider.image }}
                      />
                      <View style={styles.providerDetails}>
                        <Text variant="titleMedium" style={styles.providerName}>
                          {booking.provider.name}
                        </Text>
                        <Text variant="bodySmall" style={styles.category}>
                          {booking.provider.category}
                        </Text>
                      </View>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(booking.status) }]}>
                      <MaterialCommunityIcons
                        name={getStatusIcon(booking.status)}
                        size={16}
                        color="#fff"
                      />
                      <Text variant="bodySmall" style={styles.statusText}>
                        {booking.status}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.bookingDetails}>
                    <View style={styles.detailRow}>
                      <MaterialCommunityIcons name="calendar" size={18} color="#666" />
                      <Text variant="bodyMedium" style={styles.detailText}>
                        {booking.date}
                      </Text>
                    </View>
                    <View style={styles.detailRow}>
                      <MaterialCommunityIcons name="clock-outline" size={18} color="#666" />
                      <Text variant="bodyMedium" style={styles.detailText}>
                        {booking.time}
                      </Text>
                    </View>
                    <View style={styles.detailRow}>
                      <MaterialCommunityIcons name="cash" size={18} color="#666" />
                      <Text variant="bodyMedium" style={styles.detailText}>
                        {booking.amount}
                      </Text>
                    </View>
                  </View>

                  {booking.status === 'completed' && (
                    <TouchableOpacity style={styles.rateButton}>
                      <MaterialCommunityIcons name="star-outline" size={20} color={theme.colors.primary} />
                      <Text variant="bodyMedium" style={styles.rateButtonText}>
                        Rate Service
                      </Text>
                    </TouchableOpacity>
                  )}
                </Card.Content>
              </Card>
            </Animatable.View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontWeight: 'bold',
  },
  filterContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterContent: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  filterChip: {
    marginRight: 8,
  },
  scrollContent: {
    padding: 15,
  },
  bookingCard: {
    marginBottom: 15,
    elevation: 2,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  providerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  providerDetails: {
    marginLeft: 12,
  },
  providerName: {
    fontWeight: '600',
  },
  category: {
    color: '#666',
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    marginLeft: 5,
    textTransform: 'capitalize',
  },
  bookingDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    marginLeft: 5,
    color: '#666',
  },
  rateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  rateButtonText: {
    marginLeft: 8,
    color: '#6200EE',
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 20,
    color: '#999',
  },
});

export default BookingsScreen;



