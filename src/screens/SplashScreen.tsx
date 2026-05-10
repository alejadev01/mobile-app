import React, { useEffect } from 'react';

import {
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {

  const navigation = useNavigation();

  useEffect(() => {

    const timer = setTimeout(() => {
      navigation.navigate('LoginScreen' as never);
    }, 2000);

    return () => clearTimeout(timer);

  }, []);

  return (

    <View style={styles.container}>

      <StatusBar
        barStyle="light-content"
        backgroundColor="#000000"
      />

      {/* CONTENIDO */}
      <View style={styles.centerContainer}>

        {/* LOGO */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>
            N
          </Text>
        </View>

        {/* TITULO */}
        <Text style={styles.bankName}>
          NovaBank
        </Text>

        <Text style={styles.subtitle}>
          Secure Mobile Banking
        </Text>

      </View>

      {/* LOADING */}
      <View style={styles.bottomContainer}>

        <View style={styles.loadingBar}>
          <View style={styles.loadingProgress} />
        </View>

        <Text style={styles.loadingText}>
          Loading...
        </Text>

      </View>

    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 100,
    paddingHorizontal: 30,
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 35,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,

    shadowColor: '#FFFFFF',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },

  logoText: {
    color: '#000000',
    fontSize: 60,
    fontWeight: 'bold',
  },

  bankName: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  subtitle: {
    color: '#D1D5DB',
    fontSize: 18,
    marginTop: 10,
    fontWeight: '500',
  },

  bottomContainer: {
    width: '100%',
    alignItems: 'center',
  },

  loadingBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#1F2937',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 14,
  },

  loadingProgress: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },

  loadingText: {
    color: '#D1D5DB',
    fontSize: 15,
    letterSpacing: 1,
    fontWeight: '600',
  },

});

