import React, {
  useEffect,
  useState,
} from 'react';

import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  doc,
  getDoc,
  getFirestore,
  serverTimestamp,
  setDoc,
} from '@react-native-firebase/firestore';

import {
  TERMS_OF_SERVICE,
} from './legalDocuments';

export const TERMS_VERSION = '2026-10-26';

type Props = {
  uid: string;
  onAccepted: (uid: string) => void;
  onDecline: () => void | Promise<void>;
};

export default function TermsAcceptanceScreen({
  uid,
  onAccepted,
  onDecline,
}: Props) {

  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [checking, setChecking] = useState(true);
  const [errorText, setErrorText] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  // CHECK PREVIOUS ACCEPTANCE
  useEffect(() => {
    let active = true;

    setChecking(true);
    setChecked(false);
    setErrorText('');

    const checkPreviousAcceptance = async () => {
      try {
        const db = getFirestore();
        const userRef = doc(db, 'users', uid);

        const snapshot = await getDoc(userRef);
        const data = snapshot.data();

        if (!active) {
          return;
        }

        const consent = data?.termsConsent;

        if (
          consent?.version === TERMS_VERSION &&
          consent?.acceptedAt
        ) {
          onAccepted(uid);
          return;
        }

        setChecking(false);

      } catch (error: any) {
        if (!active) {
          return;
        }

        setErrorText(
          error?.message ||
          'Unable to check your previous acceptance.',
        );

        setChecking(false);
      }
    };

    void checkPreviousAcceptance();

    return () => {
      active = false;
    };

  }, [uid, onAccepted, retryCount]);

  // SAVE ACCEPTANCE TO FIRESTORE
  const handleContinue = async () => {
    if (!checked || saving || checking) {
      return;
    }

    setSaving(true);

    try {
      const db = getFirestore();
      const userRef = doc(db, 'users', uid);

      await setDoc(
        userRef,
        {
          termsConsent: {
            version: TERMS_VERSION,
            acceptedAt: serverTimestamp(),
          },
        },
        {merge: true},
      );

      onAccepted(uid);

    } catch (error: any) {
      Alert.alert(
        'Could Not Save Acceptance',
        error?.message ||
          'Please check your internet connection.',
      );
    } finally {
      setSaving(false);
    }
  };

  // DECLINE AND SIGN OUT
  const handleDecline = () => {
    Alert.alert(
      'Do Not Agree?',
      'You must agree to the Terms of Service to enter IndigiPet.',
      [
        {
          text: 'Keep Reading',
          style: 'cancel',
        },
        {
          text: 'Sign Out',
          onPress: async () => {
            try {
              await onDecline();
            } catch {
              Alert.alert(
                'Sign Out Failed',
                'Please try again.',
              );
            }
          },
        },
      ],
    );
  };

  // CHECKING SAVED CONSENT
  if (checking) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#035643"
        />

        <Text style={styles.loadingText}>
          Checking your account...
        </Text>
      </SafeAreaView>
    );
  }

  // FIRESTORE ERROR
  if (errorText) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text style={styles.title}>
          Unable to Check Account
        </Text>

        <Text style={styles.loadingText}>
          Please check your internet connection.
        </Text>

        <Text style={styles.errorText}>
          {errorText}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            setRetryCount(value => value + 1)
          }>
          <Text style={styles.buttonText}>
            Try Again
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.declineButton}
          onPress={handleDecline}>
          <Text style={styles.decline}>
            Sign Out
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Terms of Service
        </Text>

        <Text style={styles.headerSubtitle}>
          Please read before continuing
        </Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator>

        <Text style={styles.title}>
          {TERMS_OF_SERVICE.title}
        </Text>

        <Text style={styles.date}>
          Effective date:{' '}
          {TERMS_OF_SERVICE.effectiveDate}
        </Text>

        {TERMS_OF_SERVICE.intro.map(
          (paragraph, index) => (
            <Text
              key={'intro-' + index}
              style={styles.paragraph}>
              {paragraph}
            </Text>
          ),
        )}

        {TERMS_OF_SERVICE.sections.map(
          (section, index) => (
            <View
              key={'section-' + index}
              style={styles.section}>

              <Text style={styles.heading}>
                {section.heading}
              </Text>

              {section.paragraphs.map(
                (paragraph, paragraphIndex) => (
                  <Text
                    key={'paragraph-' + paragraphIndex}
                    style={styles.paragraph}>
                    {paragraph}
                  </Text>
                ),
              )}
            </View>
          ),
        )}

        <TouchableOpacity
          style={styles.agreementRow}
          disabled={saving}
          onPress={() =>
            setChecked(value => !value)
          }
          accessibilityRole="checkbox"
          accessibilityState={{checked}}
          accessibilityLabel="I have read and agree to the Terms of Service">

          <View
            style={[
              styles.checkbox,
              checked && styles.checkboxChecked,
            ]}>

            {checked && (
              <Text style={styles.checkmark}>
                ✓
              </Text>
            )}
          </View>

          <Text style={styles.agreementText}>
            I have read and agree to the
            Terms of Service.
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            (!checked || saving) && styles.disabled,
          ]}
          disabled={!checked || saving}
          onPress={() => void handleContinue()}>

          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              Agree & Continue
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.declineButton}
          disabled={saving}
          onPress={handleDecline}>

          <Text style={styles.decline}>
            I Do Not Agree - Sign Out
          </Text>

        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFBEF',
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: '#FFFBEF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  loadingText: {
    fontSize: 15,
    color: '#035643',
    marginTop: 14,
    textAlign: 'center',
  },

  errorText: {
    fontSize: 13,
    color: '#B23F38',
    marginTop: 10,
    textAlign: 'center',
  },

  header: {
    backgroundColor: '#035643',
    padding: 20,
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  headerSubtitle: {
    fontSize: 14,
    color: '#D9EEE6',
    marginTop: 6,
  },

  scroll: {
    flex: 1,
  },

  content: {
    padding: 18,
    paddingBottom: 40,
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#035643',
    marginBottom: 8,
  },

  date: {
    fontSize: 14,
    color: '#484139',
    marginBottom: 18,
  },

  section: {
    marginTop: 16,
  },

  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#035643',
    marginBottom: 10,
  },

  paragraph: {
    color: '#292521',
    fontSize: 16,
    lineHeight: 25,
    marginBottom: 12,
  },

  agreementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF5E9',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#B3D5B0',
    padding: 16,
    marginTop: 28,
  },

  checkbox: {
    width: 27,
    height: 27,
    borderWidth: 2,
    borderColor: '#035643',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  checkboxChecked: {
    backgroundColor: '#035643',
  },

  checkmark: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  agreementText: {
    color: '#173C33',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    lineHeight: 23,
  },

  button: {
    backgroundColor: '#089BA1',
    minHeight: 52,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
    paddingHorizontal: 18,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  disabled: {
    opacity: 0.45,
  },

  declineButton: {
    marginTop: 20,
    alignItems: 'center',
  },

  decline: {
    color: '#B23F38',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 12,
  },
});