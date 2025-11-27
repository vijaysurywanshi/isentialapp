import { MD3LightTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6200EE',
    secondary: '#03DAC6',
    tertiary: '#FF6B35',
    error: '#B00020',
    background: '#FFFFFF',
    surface: '#FFFFFF',
    onPrimary: '#FFFFFF',
    onSecondary: '#000000',
    onBackground: '#000000',
    onSurface: '#000000',
    
    // Custom colors
    rideCategory: '#5E35B1',
    homeServiceCategory: '#00ACC1',
    errandCategory: '#FB8C00',
    foodCategory: '#E53935',
    professionalCategory: '#43A047',
    cardBackground: '#F5F5F5',
    mapMarker: '#6200EE',
  },
  roundness: 12,
  animation: {
    scale: 1.0,
  },
};



