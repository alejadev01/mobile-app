import React, { useState } from 'react';

import {
    Alert,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { Picker } from '@react-native-picker/picker';

const RegisterScreen = () => {

  const navigation = useNavigation();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {

    if (
      !firstName ||
      !lastName ||
      !phone ||
      !address ||
      !country ||
      !email ||
      !password
    ) {

      Alert.alert(
        'Missing Fields',
        'Please complete all fields'
      );

      return;
    }

    if (!email.includes('@')) {

      Alert.alert(
        'Invalid Email',
        'Please enter a valid email'
      );

      return;
    }

    if (password.length < 6) {

      Alert.alert(
        'Weak Password',
        'Password must contain at least 6 characters'
      );

      return;
    }

    console.log('Account Created');

    Alert.alert(
      'Success',
      'Account created successfully'
    );
  };

  return (

    <SafeAreaView style={styles.container}>

      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 50,
        }}
      >

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.bankName}>
            NovaBank
          </Text>

          <Text style={styles.subtitle}>
            Create Your Secure Account
          </Text>

        </View>

        {/* CARD */}
        <View style={styles.card}>

          <Text style={styles.title}>
            Create Account
          </Text>

          {/* FIRST NAME */}
          <Text style={styles.label}>
            First Name
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your first name"
            placeholderTextColor="#94A3B8"
            value={firstName}
            onChangeText={setFirstName}
          />

          {/* LAST NAME */}
          <Text style={styles.label}>
            Last Name
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your last name"
            placeholderTextColor="#94A3B8"
            value={lastName}
            onChangeText={setLastName}
          />

          {/* PHONE */}
          <Text style={styles.label}>
            Mobile / Phone
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            placeholderTextColor="#94A3B8"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          {/* ADDRESS */}
          <Text style={styles.label}>
            Address
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your address"
            placeholderTextColor="#94A3B8"
            value={address}
            onChangeText={setAddress}
          />

          {/* COUNTRY */}
          <Text style={styles.label}>
            Country
          </Text>

          <View style={styles.pickerContainer}>

            <Picker
              selectedValue={country}
              onValueChange={(itemValue: string) =>
                setCountry(itemValue)
              }
            >

              <Picker.Item
                label="Select your country"
                value=""
              />

              <Picker.Item
                label="Colombia"
                value="Colombia"
              />

              <Picker.Item
                label="United States"
                value="United States"
              />

              <Picker.Item
                label="Mexico"
                value="Mexico"
              />

              <Picker.Item
                label="Argentina"
                value="Argentina"
              />

              <Picker.Item
                label="Brazil"
                value="Brazil"
              />

              <Picker.Item
                label="Canada"
                value="Canada"
              />

              <Picker.Item
                label="Spain"
                value="Spain"
              />

              <Picker.Item
                label="France"
                value="France"
              />

              <Picker.Item
                label="Germany"
                value="Germany"
              />

              <Picker.Item
                label="Italy"
                value="Italy"
              />

            </Picker>

          </View>

          {/* EMAIL */}
          <Text style={styles.label}>
            Email
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          {/* PASSWORD */}
          <Text style={styles.label}>
            Password
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#94A3B8"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {/* REGISTER BUTTON */}
          <TouchableOpacity
            style={styles.registerButton}
            onPress={handleRegister}
          >

            <Text style={styles.registerButtonText}>
              Create Account
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },

  header: {
    paddingHorizontal: 30,
    marginTop: 60,
    marginBottom: 30,
  },

  bankName: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  subtitle: {
    color: '#CBD5E1',
    marginTop: 10,
    fontSize: 16,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
    paddingBottom: 60,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 35,
  },

  label: {
    color: '#334155',
    fontSize: 15,
    marginBottom: 10,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    fontSize: 16,
    marginBottom: 22,
    color: '#0F172A',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  pickerContainer: {
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },

  registerButton: {
    backgroundColor: '#0F172A',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },

  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

});