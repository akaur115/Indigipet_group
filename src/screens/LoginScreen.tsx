
import React, {useState} from 'react';

import {
  ActivityIndicator,
  Alert,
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

import {
  getAuth,
  getMultiFactorResolver,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from '@react-native-firebase/auth';

import type {
  MultiFactorResolver,
} from '@react-native-firebase/auth';

// CLIENT'S NEW ESIBAN HEAD
import EsibanHead from '../../assets/images/esiban-head.svg';

type Props = {
  onRegister: () => void;
  onBack: () => void;
  onMFARequired: (
    resolver: MultiFactorResolver,
  ) => void;
};

export default function LoginScreen({
  onRegister,
  onBack,
  onMFARequired,
}: Props) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [resetting, setResetting] = useState(false);

  // LOGIN
  const handleLogin = async () => {

    if (loading) {
      return;
    }

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      Alert.alert(
        'Missing Information',
        'Please enter your email and password.',
      );
      return;
    }

    setLoading(true);

    try {

      const auth = getAuth();

      // FIREBASE SIGN-IN
      await signInWithEmailAndPassword(
        auth,
        cleanEmail,
        password,
      );

      // App.tsx authentication listener
      // handles email verification,
      // MFA setup, Terms and Home.

    } catch (error: any) {

      console.log('LOGIN ERROR:', error);

      const errorCode = String(error?.code || '');

      // SMS MULTI-FACTOR AUTHENTICATION
      if (
        errorCode ===
        'auth/multi-factor-auth-required'
      ) {

        try {

          const resolver = getMultiFactorResolver(
            getAuth(),
            error,
          );

          onMFARequired(resolver);

        } catch (mfaError: any) {

          Alert.alert(
            'Verification Error',
            mfaError?.message ||
              'Unable to start phone verification.',
          );

        }

      } else if (
        errorCode === 'auth/invalid-email'
      ) {

        Alert.alert(
          'Invalid Email',
          'Please enter a valid email address.',
        );

      } else if (
        errorCode === 'auth/wrong-password' ||
        errorCode === 'auth/invalid-credential' ||
        errorCode === 'auth/user-not-found'
      ) {

        Alert.alert(
          'Login Failed',
          'Incorrect email or password. Please try again.',
        );

      } else if (
        errorCode === 'auth/too-many-requests'
      ) {

        Alert.alert(
          'Too Many Attempts',
          'Please try again later.',
        );

      } else if (
        errorCode === 'auth/network-request-failed'
      ) {

        Alert.alert(
          'Connection Error',
          'Please check your internet connection.',
        );

      } else {

        Alert.alert(
          'Login Failed',
          error?.message ||
            'Something went wrong. Please try again.',
        );

      }

    } finally {
      setLoading(false);
    }
  };

  // FORGOT PASSWORD
  const handleForgotPassword = async () => {

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      Alert.alert(
        'Enter Your Email',
        'Please enter your email address first.',
      );
      return;
    }

    if (resetting) {
      return;
    }

    setResetting(true);

    try {

      await sendPasswordResetEmail(
        getAuth(),
        cleanEmail,
      );

      Alert.alert(
        'Password Reset',
        'If an account exists for this email, password reset instructions will be sent.',
      );

    } catch (error: any) {

      Alert.alert(
        'Reset Failed',
        error?.message ||
          'Unable to send password reset email.',
      );

    } finally {
      setResetting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        barStyle="light-content"
      />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          {/* APPLICATION NAME */}
          <Text style={styles.logo}>
            IndigiPet
          </Text>

          {/* NEW CLIENT RACCOON HEAD */}
          <View style={styles.raccoonContainer}>

            <EsibanHead
              width={100}
              height={90}
            />

          </View>

          {/* WELCOME MESSAGE */}
          <Text style={styles.heading}>
            Welcome Back!
          </Text>

          <Text style={styles.description}>
            Esiban missed you! Log in to continue
            your learning journey.
          </Text>

          {/* EMAIL */}
          <View style={styles.form}>

            <Text style={styles.label}>
              Email
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#999999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              accessibilityLabel="Email address"
              editable={!loading}
            />

            {/* PASSWORD */}
            <Text style={styles.label}>
              Password
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#999999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="current-password"
              textContentType="password"
              accessibilityLabel="Password"
              editable={!loading}
            />

            {/* FORGOT PASSWORD */}
            <TouchableOpacity
              style={styles.forgotPasswordButton}
              onPress={() =>
                void handleForgotPassword()
              }
              disabled={loading || resetting}>

              <Text style={styles.forgotPasswordText}>
                {resetting
                  ? 'Sending...'
                  : 'Forgot Password?'}
              </Text>

            </TouchableOpacity>

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                loading && styles.disabledButton,
              ]}
              onPress={() => void handleLogin()}
              disabled={loading}
              accessibilityRole="button">

              {loading ? (

                <ActivityIndicator
                  color="#FFFFFF"
                />

              ) : (

                <Text style={styles.loginButtonText}>
                  Login
                </Text>

              )}

            </TouchableOpacity>

            {/* CREATE ACCOUNT */}
            <TouchableOpacity
              style={styles.registerButton}
              onPress={onRegister}
              disabled={loading}>

              <Text style={styles.registerText}>
                Don't have an account? Create Account
              </Text>

            </TouchableOpacity>

            {/* BACK TO WELCOME */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBack}
              disabled={loading}>

              <Text style={styles.backText}>
                Back to Welcome
              </Text>

            </TouchableOpacity>

          </View>

        </ScrollView>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFBEF',
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 30,
  },

  // APPLICATION NAME
  logo: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#035643',
    textAlign: 'center',
    marginBottom: 24,
  },

  // NEW ESIBAN HEAD
  raccoonContainer: {
    width: 110,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  // WELCOME TEXT
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#035643',
    textAlign: 'center',
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: '#6E6151',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 34,
    paddingHorizontal: 8,
  },

  // FORM
  form: {
    width: '100%',
  },

  label: {
    fontSize: 15,
    fontWeight: '500',
    color: '#035643',
    marginBottom: 9,
  },

  input: {
    width: '100%',
    height: 51,
    borderWidth: 1,
    borderColor: '#D4D4D4',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    color: '#292521',
    fontSize: 16,
    paddingHorizontal: 15,
    marginBottom: 22,
  },

  // FORGOT PASSWORD
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    marginTop: -12,
    marginBottom: 27,
  },

  forgotPasswordText: {
    color: '#089BA1',
    fontSize: 14,
  },

  // LOGIN BUTTON
  loginButton: {
    backgroundColor: '#035643',
    width: '100%',
    height: 54,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  disabledButton: {
    opacity: 0.6,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  // REGISTER LINK
  registerButton: {
    alignItems: 'center',
    marginBottom: 24,
  },

  registerText: {
    color: '#089BA1',
    fontSize: 14,
    textAlign: 'center',
  },

  // BACK BUTTON
  backButton: {
    alignItems: 'center',
  },

  backText: {
    fontSize: 14,
    color: '#6E6151',
  },
});
