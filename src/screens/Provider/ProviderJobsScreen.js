import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, useTheme, Card, Chip, Avatar, Button, Modal, Portal } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import * as Animatable from 'react-native-animatable';

const MOCK_JOBS = [
  {
    id: '1',
    customer: {
      name: 'Ravi Kumar',
      image: 'https://i.pravatar.cc/150?img=11',
      phone: '+91 98765 43220',
    },
    service: 'House Painting',
    status: 'pending',
    date: '2024-11-17',
    time: '10:00 AM',
    location: 'Sector 18, Noida',
    amount: '₹450',
    description: 'Need painting for 2 rooms, approximately 300 sq ft.',
  },
  {
    id: '2',
    customer: {
      name: 'Priya Singh',
      image: 'https://i.pravatar.cc/150?img=23',
      phone: '+91 98765 43221',
    },
    service: 'Plumbing Work',
    status: 'accepted',
    date: '2024-11-16',
    time: '2:00 PM',
    location: 'Dwarka, Delhi',
    amount: '₹300',
    description: 'Kitchen sink leaking, need urgent fix.',
  },
  {
    id: '3',
    customer: {
      name: 'Amit Sharma',
      image: 'https://i.pravatar.cc/150?img=13',
      phone: '+91 98765 43222',
    },
    service: 'Electrical Work',
    status: 'completed',
    date: '2024-11-15',
    time: '11:00 AM',
    location: 'Vasant Kunj, Delhi',
    amount: '₹200',
    description: 'Switch board installation.',
  },
];

const ProviderJobsScreen = () => {
  const theme = useTheme();
  const [filter, setFilter] = useState('all');
  const [selectedJob, setSelectedJob] = useState(null);
  const [showJobModal, setShowJobModal] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#4CAF50';
      case 'accepted':
        return '#2196F3';
      case 'pending':
        return '#FF9800';
      case 'rejected':
        return '#F44336';
      default:
        return '#999';
    }
  };

  const filteredJobs = filter === 'all'
    ? MOCK_JOBS
    : MOCK_JOBS.filter(j => j.status === filter);

  const handleJobPress = (job) => {
    setSelectedJob(job);
    setShowJobModal(true);
  };

  const handleAcceptJob = () => {
    // Handle job acceptance
    setShowJobModal(false);
  };

  const handleRejectJob = () => {
    // Handle job rejection
    setShowJobModal(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.headerTitle}>
          Job Requests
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
          selected={filter === 'pending'}
          onPress={() => setFilter('pending')}
          style={styles.filterChip}
        >
          Pending
        </Chip>
        <Chip
          selected={filter === 'accepted'}
          onPress={() => setFilter('accepted')}
          style={styles.filterChip}
        >
          Accepted
        </Chip>
        <Chip
          selected={filter === 'completed'}
          onPress={() => setFilter('completed')}
          style={styles.filterChip}
        >
          Completed
        </Chip>
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {filteredJobs.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="briefcase-outline" size={80} color="#ccc" />
            <Text variant="titleMedium" style={styles.emptyText}>
              No jobs found
            </Text>
          </View>
        ) : (
          filteredJobs.map((job, index) => (
            <Animatable.View
              key={job.id}
              animation="fadeInUp"
              duration={600}
              delay={index * 100}
            >
              <TouchableOpacity onPress={() => handleJobPress(job)}>
                <Card style={styles.jobCard}>
                  <Card.Content>
                    <View style={styles.jobHeader}>
                      <View style={styles.customerInfo}>
                        <Avatar.Image size={50} source={{ uri: job.customer.image }} />
                        <View style={styles.customerDetails}>
                          <Text variant="titleMedium" style={styles.customerName}>
                            {job.customer.name}
                          </Text>
                          <Text variant="bodySmall" style={styles.service}>
                            {job.service}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={[styles.statusBadge, { backgroundColor: getStatusColor(job.status) }]}
                      >
                        <Text variant="bodySmall" style={styles.statusText}>
                          {job.status}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.jobDetails}>
                      <View style={styles.detailRow}>
                        <MaterialCommunityIcons name="calendar" size={16} color="#666" />
                        <Text variant="bodySmall" style={styles.detailText}>
                          {job.date} at {job.time}
                        </Text>
                      </View>
                      <View style={styles.detailRow}>
                        <MaterialCommunityIcons name="map-marker" size={16} color="#666" />
                        <Text variant="bodySmall" style={styles.detailText}>
                          {job.location}
                        </Text>
                      </View>
                      <View style={styles.detailRow}>
                        <MaterialCommunityIcons name="cash" size={16} color="#666" />
                        <Text variant="bodySmall" style={styles.detailText}>
                          {job.amount}
                        </Text>
                      </View>
                    </View>

                    {job.status === 'pending' && (
                      <View style={styles.actionButtons}>
                        <Button
                          mode="contained"
                          onPress={() => handleJobPress(job)}
                          style={styles.acceptButton}
                          compact
                        >
                          Accept
                        </Button>
                        <Button
                          mode="outlined"
                          onPress={handleRejectJob}
                          style={styles.rejectButton}
                          compact
                        >
                          Reject
                        </Button>
                      </View>
                    )}
                  </Card.Content>
                </Card>
              </TouchableOpacity>
            </Animatable.View>
          ))
        )}
      </ScrollView>

      {/* Job Details Modal */}
      {selectedJob && (
        <Portal>
          <Modal
            visible={showJobModal}
            onDismiss={() => setShowJobModal(false)}
            contentContainerStyle={styles.modalContent}
          >
            <Text variant="headlineSmall" style={styles.modalTitle}>
              Job Details
            </Text>

            <View style={styles.modalCustomer}>
              <Avatar.Image size={60} source={{ uri: selectedJob.customer.image }} />
              <View style={styles.modalCustomerDetails}>
                <Text variant="titleLarge">{selectedJob.customer.name}</Text>
                <Text variant="bodyMedium" style={styles.modalPhone}>
                  {selectedJob.customer.phone}
                </Text>
              </View>
            </View>

            <View style={styles.modalSection}>
              <Text variant="titleMedium" style={styles.modalSectionTitle}>
                Service
              </Text>
              <Text variant="bodyLarge">{selectedJob.service}</Text>
            </View>

            <View style={styles.modalSection}>
              <Text variant="titleMedium" style={styles.modalSectionTitle}>
                Description
              </Text>
              <Text variant="bodyMedium" style={styles.modalDescription}>
                {selectedJob.description}
              </Text>
            </View>

            <View style={styles.modalSection}>
              <Text variant="titleMedium" style={styles.modalSectionTitle}>
                Schedule
              </Text>
              <Text variant="bodyMedium">
                {selectedJob.date} at {selectedJob.time}
              </Text>
            </View>

            <View style={styles.modalSection}>
              <Text variant="titleMedium" style={styles.modalSectionTitle}>
                Location
              </Text>
              <Text variant="bodyMedium">{selectedJob.location}</Text>
            </View>

            <View style={styles.modalSection}>
              <Text variant="titleMedium" style={styles.modalSectionTitle}>
                Payment
              </Text>
              <Text variant="headlineSmall" style={{ color: theme.colors.primary }}>
                {selectedJob.amount}
              </Text>
            </View>

            {selectedJob.status === 'pending' && (
              <View style={styles.modalActions}>
                <Button
                  mode="contained"
                  onPress={handleAcceptJob}
                  style={styles.modalButton}
                  icon="check"
                >
                  Accept Job
                </Button>
                <Button
                  mode="outlined"
                  onPress={handleRejectJob}
                  style={styles.modalButton}
                >
                  Reject
                </Button>
              </View>
            )}

            <Button mode="text" onPress={() => setShowJobModal(false)}>
              Close
            </Button>
          </Modal>
        </Portal>
      )}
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
  jobCard: {
    marginBottom: 15,
    elevation: 2,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  customerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  customerDetails: {
    marginLeft: 12,
  },
  customerName: {
    fontWeight: '600',
  },
  service: {
    color: '#666',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    textTransform: 'capitalize',
    fontWeight: '500',
  },
  jobDetails: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    marginLeft: 8,
    color: '#666',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  acceptButton: {
    flex: 1,
    marginRight: 8,
    borderRadius: 12,
  },
  rejectButton: {
    flex: 1,
    marginLeft: 8,
    borderRadius: 12,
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
  modalContent: {
    backgroundColor: 'white',
    padding: 25,
    marginHorizontal: 20,
    borderRadius: 20,
    maxHeight: '90%',
  },
  modalTitle: {
    fontWeight: 'bold',
    marginBottom: 20,
  },
  modalCustomer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
  },
  modalCustomerDetails: {
    marginLeft: 15,
  },
  modalPhone: {
    color: '#666',
    marginTop: 5,
  },
  modalSection: {
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontWeight: '600',
    marginBottom: 8,
    color: '#666',
  },
  modalDescription: {
    color: '#666',
    lineHeight: 22,
  },
  modalActions: {
    marginTop: 10,
    marginBottom: 15,
  },
  modalButton: {
    marginBottom: 10,
    borderRadius: 12,
  },
});

export default ProviderJobsScreen;


