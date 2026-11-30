import React, {useState} from 'react';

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
  getFirestore,
  serverTimestamp,
  setDoc,
} from '@react-native-firebase/firestore';

import {
  TERMS_OF_SERVICE,
} from './legalDocuments';

// Change this only after the client
// approves a new version of the Terms.
const TERMS_VERSION = '2026-10-26';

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

  // ALWAYS REQUIRE AGREEMENT ON A NEW SIGN-IN
  // DO NOT SKIP BASED ON PREVIOUS FIRESTORE CONSENT

  const [checked, setChecked] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  // ACCEPT TERMS AND SAVE TO FIREBASE
  const handleContinue = async () => {
    if (!checked || saving) {
      return;
    }

    setSaving(true);

    try {
      const db = getFirestore();

      const userRef = doc(
        db,
        'users',
        uid,
      );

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

      // ALLOW THE USER TO ENTER HOME
      onAccepted(uid);

    } catch (e: any) {
      Alert.alert(
        'Could Not Save Acceptance',
        e?.message ||
          'Please check your internet connection.',
      );
    } finally {
      setSaving(false);
    }
  };

  // DECLINE TERMS AND SIGN OUT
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
          onPress: () => {
            void onDecline();
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        barStyle="light-content"
      />

      {/* HEADER */}
      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          Terms of Service
        </Text>

        <Text style={styles.headerSubtitle}>
          Please read before continuing
        </Text>

      </View>

      {/* COMPLETE TERMS DOCUMENT */}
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

        {/* CLIENT INTRODUCTION */}
        {TERMS_OF_SERVICE.intro.map(
          (paragraph, index) => (
            <Text
              key={'intro-' + index}
              style={styles.paragraph}>
              {paragraph}
            </Text>
          ),
        )}

        {/* CLIENT TERMS SECTIONS */}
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
                    key={
                      'paragraph-' +
                      paragraphIndex
                    }
                    style={styles.paragraph}>
                    {paragraph}
                  </Text>
                ),
              )}

            </View>
          ),
        )}

        {/* AGREEMENT CHECKBOX */}
        <TouchableOpacity
          style={styles.agreementRow}
          onPress={() =>
            setChecked(value => !value)
          }
          accessibilityRole="checkbox"
          accessibilityState={{
            checked,
          }}
          accessibilityLabel={
            'I have read and agree to the Terms of Service'
          }>

          <View
            style={[
              styles.checkbox,
              checked &&
                styles.checkboxChecked,
            ]}>

            {checked && (
              <Text style={styles.checkmark}>
                ✓
              </Text>
            )}

          </View>

          <Text style={styles.agreementText}>
            I have read and agree to
            the Terms of Service.
          </Text>

        </TouchableOpacity>

        {/* AGREE AND CONTINUE */}
        <TouchableOpacity
          style={[
            styles.button,
            (!checked || saving) &&
              styles.disabled,
          ]}
          disabled={!checked || saving}
          onPress={() =>
            void handleContinue()
          }>

          {saving ? (
            <ActivityIndicator
              color="#FFFFFF"
            />
          ) : (
            <Text style={styles.buttonText}>
              Agree & Continue
            </Text>
          )}

        </TouchableOpacity>

        {/* DECLINE AND SIGN OUT */}
        <TouchableOpacity
          style={styles.declineButton}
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