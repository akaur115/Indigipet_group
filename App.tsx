import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  ActivityIndicator,
  Alert,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import type {
  MultiFactorResolver,
  User,
} from '@react-native-firebase/auth';

import type {
  SvgProps,
} from 'react-native-svg';

// AUTHENTICATION SCREENS
import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import VerifyEmailScreen from './src/screens/VerifyEmailScreen';
import MFASetupScreen from './src/screens/MFASetupScreen';
import MFAVerifyScreen from './src/screens/MFAVerifyScreen';

// MAIN APPLICATION SCREENS
import HomeScreen from './src/screens/HomeScreen';
import LearningScreen from './src/screens/LearningScreen';
import SettingsScreen from './src/screens/SettingsScreen';

// TERMS OF SERVICE
import TermsAcceptanceScreen from './src/screens/TermsAcceptanceScreen';

// FIREBASE AUTHENTICATION
import {
  getCurrentUser,
  listenToAuthState,
  logoutUser,
  userHasMFA,
} from './src/services/authService';

// SVG ICONS
import PawIcon from './assets/icons/paw-icon.svg';
import BookIcon from './assets/icons/book-icon.svg';
import CogIcon from './assets/icons/cog-icon.svg';

// SCREEN TYPES
type Screen =
  | 'welcome'
  | 'login'
  | 'register'
  | 'verifyEmail'
  | 'mfaSetup'
  | 'mfaVerify'
  | 'home'
  | 'learning'
  | 'settings';

type MainTab =
  | 'home'
  | 'learning'
  | 'settings';

// BOTTOM NAVIGATION ICONS
const TAB_ICONS: Record<
  MainTab,
  React.ComponentType<SvgProps>
> = {
  home: PawIcon,
  learning: BookIcon,
  settings: CogIcon,
};

const TABS: {
  id: MainTab;
  label: string;
}[] = [
  {
    id: 'home',
    label: 'Home',
  },
  {
    id: 'learning',
    label: 'Learning',
  },
  {
    id: 'settings',
    label: 'Settings',
  },
];

function AppContent() {

  // ANDROID SAFE AREA
  const insets = useSafeAreaInsets();

  const topInset = Math.max(
    insets.top,
    Platform.OS === 'android'
      ? StatusBar.currentHeight ?? 24
      : 0,
  );

  const bottomInset = Math.max(
    insets.bottom,
    Platform.OS === 'android'
      ? 24
      : 0,
  );

  // CURRENT SCREEN
  const [
    currentScreen,
    setCurrentScreen,
  ] = useState<Screen>('welcome');

  // CHECK SAVED LOGIN
  const [
    checkingLogin,
    setCheckingLogin,
  ] = useState(true);

  // MFA RESOLVER
  const [
    mfaResolver,
    setMFAResolver,
  ] = useState<MultiFactorResolver | null>(
    null,
  );

  // TERMS ACCEPTANCE FOR CURRENT SESSION
  const [
    termsAcceptedUid,
    setTermsAcceptedUid,
  ] = useState<string | null>(null);

  // TRACK AUTHENTICATED ACCOUNT
  const lastAuthenticatedUid =
    useRef<string | null>(null);

  // LOGIN AFTER MFA SETUP
  const goToLoginAfterSignOut =
    useRef(false);

  // TERMS ACCEPTED CALLBACK
  const handleTermsAccepted = useCallback(
    (uid: string) => {
      setTermsAcceptedUid(uid);
    },
    [],
  );

  // FIREBASE AUTHENTICATION LISTENER
  useEffect(() => {

    const unsubscribe = listenToAuthState(
      (user: User | null) => {

        const nextUid =
          user?.uid ?? null;

        // RESET TERMS WHEN THE AUTHENTICATED
        // ACCOUNT CHANGES OR SIGNS OUT
        if (
          lastAuthenticatedUid.current !==
          nextUid
        ) {
          lastAuthenticatedUid.current =
            nextUid;

          setTermsAcceptedUid(null);
        }

        if (!user) {

          // USER HAS SIGNED OUT
          setTermsAcceptedUid(null);

          if (
            goToLoginAfterSignOut.current
          ) {
            goToLoginAfterSignOut.current =
              false;

            setCurrentScreen('login');

          } else {
            setCurrentScreen('welcome');
          }

        } else if (!user.emailVerified) {

          // EMAIL VERIFICATION REQUIRED
          setCurrentScreen(
            'verifyEmail',
          );

        } else if (!userHasMFA(user)) {

          // MFA REQUIRED
          setCurrentScreen('mfaSetup');

        } else {

          // LOGIN SUCCESSFUL
          // TERMS SCREEN IS CHECKED BEFORE HOME
          setCurrentScreen('home');

        }

        setCheckingLogin(false);
      },
    );

    return unsubscribe;
  }, []);

  // SIGN OUT
  const handleLogout = async () => {
    try {

      goToLoginAfterSignOut.current =
        false;

      // REMOVE CURRENT SESSION APPROVAL
      setTermsAcceptedUid(null);

      await logoutUser();

      setMFAResolver(null);

      setCurrentScreen('welcome');

    } catch (error) {

      console.log(
        'LOGOUT ERROR:',
        error,
      );

      throw error;
    }
  };

  // SCREEN NAVIGATION
  const renderScreen = () => {

    switch (currentScreen) {

      // WELCOME SCREEN
      case 'welcome':

        return (
          <WelcomeScreen
            onLogin={() =>
              setCurrentScreen('login')
            }
            onRegister={() =>
              setCurrentScreen('register')
            }
          />
        );

      // LOGIN SCREEN
      case 'login':

        return (
          <LoginScreen
            onRegister={() =>
              setCurrentScreen('register')
            }
            onBack={() =>
              setCurrentScreen('welcome')
            }
            onMFARequired={resolver => {
              setMFAResolver(resolver);

              setCurrentScreen(
                'mfaVerify',
              );
            }}
          />
        );

      // REGISTRATION SCREEN
      case 'register':

        return (
          <RegisterScreen
            onLogin={() =>
              setCurrentScreen('login')
            }
            onBack={() =>
              setCurrentScreen('welcome')
            }
          />
        );

      // EMAIL VERIFICATION
      case 'verifyEmail':

        return (
          <VerifyEmailScreen
            onVerified={() =>
              setCurrentScreen('mfaSetup')
            }
            onBack={() =>
              setCurrentScreen('login')
            }
          />
        );

      // MFA SETUP
      case 'mfaSetup':

        return (
          <MFASetupScreen
            onComplete={async () => {

              try {

                goToLoginAfterSignOut.current =
                  true;

                await logoutUser();

                setMFAResolver(null);

                // NEW LOGIN MUST ACCEPT TERMS AGAIN
                setTermsAcceptedUid(null);

                setCurrentScreen('login');

              } catch (error) {

                goToLoginAfterSignOut.current =
                  false;

                console.log(
                  'AUTO LOGOUT ERROR:',
                  error,
                );

                Alert.alert(
                  'Setup Complete',
                  'MFA setup completed, but automatic logout failed. Please log out from Settings.',
                );

                setCurrentScreen('home');
              }
            }}
          />
        );

      // MFA VERIFICATION
      case 'mfaVerify':

        if (!mfaResolver) {

          return (
            <LoginScreen
              onRegister={() =>
                setCurrentScreen(
                  'register',
                )
              }
              onBack={() =>
                setCurrentScreen(
                  'welcome',
                )
              }
              onMFARequired={resolver => {

                setMFAResolver(
                  resolver,
                );

                setCurrentScreen(
                  'mfaVerify',
                );
              }}
            />
          );
        }

        return (
          <MFAVerifyScreen
            resolver={mfaResolver}
            onComplete={() => {

              setMFAResolver(null);

              // TERMS SCREEN APPEARS BEFORE HOME
              setCurrentScreen('home');

            }}
            onCancel={() => {

              setMFAResolver(null);

              setCurrentScreen('login');

            }}
          />
        );

      // MAIN APPLICATION
      case 'home':
      case 'learning':
      case 'settings': {

        const user = getCurrentUser();

        if (!user) {

          return (
            <View
              style={styles.loadingContainer}>

              <ActivityIndicator
                size="large"
                color="#035643"
              />

            </View>
          );
        }

        // REQUIRE TERMS ACCEPTANCE
        // BEFORE ACCESSING ANY MAIN SCREEN
        if (
          termsAcceptedUid !== user.uid
        ) {

          return (
            <TermsAcceptanceScreen
              uid={user.uid}
              onAccepted={
                handleTermsAccepted
              }
              onDecline={
                handleLogout
              }
            />
          );
        }

        // TERMS ACCEPTED
        // SHOW MAIN APPLICATION
        return (
          <View style={styles.mainLayout}>

            {/* ACTIVE SCREEN */}
            <View style={styles.mainContent}>

              {currentScreen === 'home' ? (

                <HomeScreen
                  uid={user.uid}
                />

              ) : currentScreen ===
                'learning' ? (

                <LearningScreen
                  uid={user.uid}
                  onReturnHome={() =>
                    setCurrentScreen(
                      'home',
                    )
                  }
                />

              ) : (

                <SettingsScreen
                  email={
                    user.email ?? ''
                  }
                  onLogout={
                    handleLogout
                  }
                  onReturnHome={() =>
                    setCurrentScreen(
                      'home',
                    )
                  }
                />

              )}

            </View>

            {/* BOTTOM NAVIGATION */}
            <View style={styles.bottomBar}>

              {TABS.map(tab => {

                const selected =
                  currentScreen === tab.id;

                const IconComponent =
                  TAB_ICONS[tab.id];

                const iconColor =
                  selected
                    ? '#035643'
                    : '#777777';

                return (
                  <TouchableOpacity
                    key={tab.id}
                    style={[
                      styles.bottomItem,
                      selected &&
                        styles.bottomItemSelected,
                    ]}
                    onPress={() =>
                      setCurrentScreen(
                        tab.id,
                      )
                    }
                    accessibilityRole="tab"
                    accessibilityState={{
                      selected,
                    }}
                    accessibilityLabel={
                      tab.label
                    }>

                    {/* SVG ICON */}
                    <IconComponent
                      width={22}
                      height={22}
                      fill={iconColor}
                      stroke={iconColor}
                      color={iconColor}
                    />

                    {/* TAB LABEL */}
                    <Text
                      style={[
                        styles.bottomText,
                        selected &&
                          styles.bottomTextSelected,
                      ]}>
                      {tab.label}
                    </Text>

                  </TouchableOpacity>
                );
              })}

            </View>

          </View>
        );
      }

      // FALLBACK
      default:

        return (
          <WelcomeScreen
            onLogin={() =>
              setCurrentScreen('login')
            }
            onRegister={() =>
              setCurrentScreen('register')
            }
          />
        );
    }
  };

  return (
    <View style={styles.container}>

      <StatusBar
        barStyle="light-content"
      />

      {/* STATUS BAR SAFE AREA */}
      <View
        style={[
          styles.topSafeArea,
          {
            height: topInset,
          },
        ]}
      />

      {/* APP CONTENT */}
      <View style={styles.appContent}>

        {checkingLogin ? (

          <View
            style={styles.loadingContainer}>

            <ActivityIndicator
              size="large"
              color="#035643"
            />

            <Text
              style={styles.loadingText}>
              Loading IndigiPet...
            </Text>

          </View>

        ) : (

          renderScreen()

        )}

      </View>

      {/* ANDROID NAVIGATION SAFE AREA */}
      <View
        style={[
          styles.bottomSafeArea,
          {
            height: bottomInset,
          },
        ]}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#035643',
  },

  topSafeArea: {
    backgroundColor: '#035643',
  },

  bottomSafeArea: {
    backgroundColor: '#FFFBF0',
  },

  appContent: {
    flex: 1,
    backgroundColor: '#FFFBEF',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFBEF',
  },

  loadingText: {
    color: '#035643',
    marginTop: 12,
    fontSize: 15,
  },

  mainLayout: {
    flex: 1,
    backgroundColor: '#FFFBEF',
  },

  mainContent: {
    flex: 1,
    minHeight: 0,
  },

  // BOTTOM NAVIGATION
  bottomBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBF0',
    borderTopWidth: 1,
    borderTopColor: '#E5DAC8',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  bottomItem: {
    flex: 1,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    marginHorizontal: 3,
  },

  bottomItemSelected: {
    backgroundColor: '#DFEFE7',
  },

  bottomText: {
    fontSize: 11,
    color: '#484139',
    marginTop: 3,
    includeFontPadding: false,
  },

  bottomTextSelected: {
    color: '#035643',
    fontWeight: 'bold',
  },
});

export default function App() {

  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );

}