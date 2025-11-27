import React from 'react';
import { View, StyleSheet, Image, Dimensions } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Animatable from 'react-native-animatable';

const { height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const theme = useTheme();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topSection}>
        <Animatable.View animation="fadeInDown" duration={1000}>
          <Text variant="displaySmall" style={[styles.title, { color: theme.colors.primary }]}>
            ServiceHub
          </Text>
          <Text variant="titleMedium" style={styles.subtitle}>
            All-in-One Service Marketplace
          </Text>
        </Animatable.View>

        <Animatable.View animation="bounceIn" duration={1500} delay={300}>
          <View style={styles.iconContainer}>
            <Text style={styles.emoji}>🚗</Text>
            <Text style={styles.emoji}>🛠️</Text>
            <Text style={styles.emoji}>🍽️</Text>
            <Text style={styles.emoji}>💼</Text>
          </View>
        </Animatable.View>

        <Animatable.View animation="fadeInUp" duration={1000} delay={600}>
          <Text variant="bodyLarge" style={styles.description}>
            Connect with local service providers for rides, home services, errands, food, and more!
          </Text>
        </Animatable.View>
      </View>

      <Animatable.View animation="fadeInUp" duration={1000} delay={900} style={styles.bottomSection}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('Login', { userType: 'customer' })}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          I need a service
        </Button>

        <Button
          mode="outlined"
          onPress={() => navigation.navigate('Login', { userType: 'provider' })}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          I provide services
        </Button>

        <Text variant="bodySmall" style={styles.footerText}>
          Empowering local communities
        </Text>
      </Animatable.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 40,
  },
  iconContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
  },
  emoji: {
    fontSize: 50,
    marginHorizontal: 10,
  },
  description: {
    textAlign: 'center',
    color: '#666',
    paddingHorizontal: 20,
  },
  bottomSection: {
    paddingHorizontal: 30,
    paddingBottom: 30,
  },
  button: {
    marginVertical: 8,
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  footerText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
  },
});

export default WelcomeScreen;

