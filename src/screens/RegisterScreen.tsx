import React, { useState } from 'react';

import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';

const RegisterScreen = () => {

  const navigation = useNavigation();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState<any>({});
  const [emailError, setEmailError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handlePhoneChange = (text: string) => {

    const cleaned = text.replace(/[^0-9]/g, '');

    if (cleaned.length <= 10) {
      setPhone(cleaned);
    }
  };

  // EMAIL VALIDATION
  const handleEmailChange = (text: string) => {

    setEmail(text);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const isValid = emailRegex.test(text);

    setEmailError(
      text.length > 0 && !isValid
    );
  };

  // REGISTER
  const handleRegister = () => {

    const newErrors: any = {};

    if (!firstName) newErrors.firstName = true;

    if (!lastName) newErrors.lastName = true;

    if (!phone || phone.length !== 10) {
      newErrors.phone = true;
    }

    if (!address) newErrors.address = true;

    if (!country) newErrors.country = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      newErrors.email = true;
    }

    if (!password || password.length < 6) {
      newErrors.password = true;
    }

    setErrors(newErrors);

    // IF THERE ARE ERRORS
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // SUCCESS MESSAGE
    alert('Registration Successful');

    // GO TO LOGIN AFTER 2 SECONDS
    setTimeout(() => {

      navigation.navigate(
        'LoginScreen' as never
      );

    }, 2000);
  };

  const getStyle = (field: string) => [

    styles.input,

    errors[field] && styles.errorInput,

  ];

  return (

    <SafeAreaView style={styles.container}>

      <StatusBar barStyle="light-content" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : 'height'
        }
        keyboardVerticalOffset={
          Platform.OS === 'ios'
            ? 80
            : 0
        }
      >

        <ScrollView
          contentContainerStyle={
            styles.scrollContent
          }
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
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
              style={getStyle('firstName')}
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter first name"
            />

            {/* LAST NAME */}
            <Text style={styles.label}>
              Last Name
            </Text>

            <TextInput
              style={getStyle('lastName')}
              value={lastName}
              onChangeText={setLastName}
              placeholder="Enter last name"
            />

            {/* PHONE */}
            <Text style={styles.label}>
              Phone
            </Text>

            <TextInput
              style={getStyle('phone')}
              keyboardType="numeric"
              maxLength={10}
              value={phone}
              onChangeText={handlePhoneChange}
              placeholder="Enter phone number"
            />

            {/* ADDRESS */}
            <Text style={styles.label}>
              Address
            </Text>

            <TextInput
              style={getStyle('address')}
              value={address}
              onChangeText={setAddress}
              placeholder="Enter address"
            />

            {/* COUNTRY */}
            <Text style={styles.label}>
              Country
            </Text>

            <View
              style={[
                styles.pickerContainer,
                errors.country &&
                styles.errorInput,
              ]}
            >

              <Picker
                selectedValue={country}
                onValueChange={setCountry}
              >

                <Picker.Item
                  label="Select country"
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
                  label="Chile"
                  value="Chile"
                />

                <Picker.Item
                  label="Peru"
                  value="Peru"
                />

                <Picker.Item
                  label="Ecuador"
                  value="Ecuador"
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

                <Picker.Item
                  label="United Kingdom"
                  value="United Kingdom"
                />

                <Picker.Item
                  label="Japan"
                  value="Japan"
                />

                <Picker.Item
                  label="China"
                  value="China"
                />

                <Picker.Item
                  label="South Korea"
                  value="South Korea"
                />

                <Picker.Item
                  label="Australia"
                  value="Australia"
                />

              </Picker>

            </View>

            {/* EMAIL */}
            <Text style={styles.label}>
              Email
            </Text>

            <TextInput
              style={[
                styles.input,
                (errors.email ||
                  emailError)
                  && styles.errorInput,
              ]}
              value={email}
              onChangeText={handleEmailChange}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="Enter email"
            />

            {emailError && (

              <Text style={styles.errorText}>
                Email must include "@"
                and a valid format
              </Text>

            )}

            {/* PASSWORD */}
            <Text style={styles.label}>
              Password
            </Text>

            <View
              style={styles.passwordContainer}
            >

              <TextInput
                style={[
                  styles.input,
                  {
                    flex: 1,
                    marginBottom: 0,
                  },
                ]}
                secureTextEntry={
                  !showPassword
                }
                value={password}
                onChangeText={setPassword}
                placeholder="Enter password"
              />

              <TouchableOpacity
                onPress={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              >

                <Text style={styles.eye}>
                  {showPassword
                    ? '🙈'
                    : '👁'}
                </Text>

              </TouchableOpacity>

            </View>

            {/* BUTTON */}
            <TouchableOpacity
              style={styles.registerButton}
              onPress={handleRegister}
            >

              <Text
                style={
                  styles.registerButtonText
                }
              >
                Create Account
              </Text>

            </TouchableOpacity>

          </View>

        </ScrollView>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
};

export default RegisterScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },

  header: {
    paddingHorizontal: 30,
    marginTop: 60,
    marginBottom: 30,
  },

  bankName: {
    color: '#fff',
    fontSize: 38,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#CBD5E1',
    marginTop: 10,
    fontSize: 16,
  },

  card: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
    minHeight: '100%',
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 25,
    color: '#0F172A',
  },

  label: {
    marginBottom: 6,
    fontWeight: '600',
    color: '#0F172A',
  },

  input: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    color: '#0F172A',
  },

  errorInput: {
    borderColor: 'red',
  },

  errorText: {
    color: 'red',
    marginBottom: 10,
    marginTop: -10,
  },

  pickerContainer: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingRight: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  eye: {
    fontSize: 18,
    paddingHorizontal: 10,
  },

  registerButton: {
    backgroundColor: '#0F172A',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  registerButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

});

