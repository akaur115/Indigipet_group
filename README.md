# IndigiPet

## Final Project Documentation

**Developers:** Arshpreet Kaur and Jaspreet Kaur  
**Project Manager:** Tyler Young  
 
---

## 1. Project Overview

IndigiPet is an Android mobile application designed to help users learn the Ojibwe language through interactive lessons, quizzes, pronunciation audio, and virtual pet care.

Users learn new Ojibwe words while taking care of Esiban, a virtual raccoon. The application encourages users to continue learning by earning experience points (XP), coins, and progressing through different levels.

The application is developed using React Native, TypeScript, and Firebase.

---
## 2. Application Features

### User Authentication

- Account registration.
- Email and password login.
- Email verification.
- Forgot password functionality.
- SMS multi-factor authentication where configured.
- Firebase Authentication integration.
- Secure sign-out.
- Mandatory account creation.

### Terms of Service

- Users must accept the Terms of Service before accessing the application.
- Acceptance is saved in Firebase Firestore.
- The acceptance date and Terms version are stored.
- Returning users do not need to accept the same Terms version again.
- Users must accept the Terms again if a new version is introduced.

### Welcome and Login Screens

- Updated Esiban raccoon head artwork.
- Consistent application branding.
- Login and Create Account buttons.
- User-friendly navigation.
- Improved screen layout and accessibility.

### Home Screen

- Esiban virtual pet.
- Hunger status bar.
- Friendship status bar.
- Experience points (XP).
- User level.
- Coin balance.
- Saved user progress.
- Navigation to learning activities and settings.

### Learning and Vocabulary

The application includes two learning categories:

1. Numbers
2. Food

Users can:

- View Ojibwe vocabulary.
- View English translations.
- Listen to pronunciation recordings.
- Practice words before starting quizzes.

### Quiz System

- Multiple-choice questions.
- Numbers and Food quizzes.
- Ojibwe pronunciation audio.
- Correct and incorrect answer feedback.
- Quiz results.
- XP and coin rewards.
- Saved learning progress.
- Level progression.

### Settings

- Account information.
- Username and email.
- Notification and sound controls.
- Application information.
- Language credits.
- Privacy Policy.
- Sign Out.
- Delete Account.

Notification and sound controls should be verified before public release.

### Account Deletion

Users can permanently delete their account directly from the application.

The process is:

1. Open Settings.
2. Press Delete Account.
3. Read the confirmation message.
4. Press Delete to confirm.
5. The application deletes the user's Firestore profile and Firebase Authentication account.
6. A successful deletion message appears.
7. The user returns to the Welcome screen.

---

## 4. Technologies Used

| Technology | Version / Purpose |
|---|---|
| React Native | 0.87.1 |
| React | 19.2.3 |
| TypeScript | Application programming language |
| Node.js | 22.18.0 used during development |
| npm | Package management |
| Metro | 0.87.1 |
| Firebase Authentication | User accounts and authentication |
| Firebase Firestore | User data and saved progress |
| React Native Firebase | 26.4.0 package family |
| React Native Sound | Pronunciation audio |
| React Native SVG | SVG images and icons |
| React Native SVG Transformer | SVG asset imports |
| Android Studio | Android development |
| Gradle | Android build system |
| Git | Version control |
| GitHub | Source code repository |
| Visual Studio Code | Code editor |

The application uses React Native CLI, not Expo Go.
Check package.json and package-lock.json for the latest approved dependency versions.

---

## 5. Hardware Requirements

The following are recommended development computer requirements.

| Requirement | Recommendation |
|---|---|
| Operating System | Windows 10 or Windows 11 |
| Processor | Intel or AMD four-core processor or better |
| RAM | Minimum recommended 16 GB |
| Preferred RAM | 32 GB |
| Storage | At least 25 GB available |
| Internet | Required |
| Virtualization | Enabled |
| Android Emulator | Pixel 4 |
| Audio Output | Speakers or headphones |

A physical Android device can also be used for testing.

---

## 6. Software Requirements

Install the following software before running the project:

1. Node.js
2. Git
3. Visual Studio Code
4. Android Studio
5. Android SDK
6. Android SDK Platform Tools
7. Android Emulator
8. Compatible Java Development Kit

### Download Links

Node.js:
https://nodejs.org/

Git:
https://git-scm.com/downloads

Visual Studio Code:
https://code.visualstudio.com/

Android Studio:
https://developer.android.com/studio

Firebase Console:
https://console.firebase.google.com/

---

## 7. Project Installation

### Step 1: Clone the Repository

Open Windows Command Prompt.

```cmd
cd C:\
git clone https://github.com/akaur115/Indigipet_group.git IP
cd C:\IP
```

The project will be available at:

```text
C:\IP
```

If the project already exists, do not clone it again.

Check the existing project:

```cmd
cd C:\IP
git status
git branch --show-current
```

After saving or committing existing changes, pull the latest approved branch:

```cmd
git pull origin main
```

### Step 2: Open the Project in VS Code

```cmd
cd C:\IP
code .
```

If the command does not work, open Visual Studio Code manually.

Select:

File > Open Folder > C:\IP

### Step 3: Verify Installed Software

Run:

```cmd
node -v
npm -v
git --version
java -version
adb version
```

Make sure all required tools are available.

### Step 4: Install Project Dependencies

```cmd
cd C:\IP
npm ci
```

Check installed dependencies:

```cmd
npm ls --depth=0
```

The package-lock.json file contains the dependency versions used by the project.

Do not independently upgrade all Firebase packages because incompatible versions may cause dependency conflicts.

---

## 8. Android Studio Configuration

### Step 1: Open Android Studio

Launch Android Studio.

Open SDK Manager.

### Step 2: Install Android SDK Components

Install the Android SDK platform and build tools required by the project's Gradle configuration.

Also install:

- Android SDK Platform Tools.
- Android SDK Build Tools.
- Android Emulator.
- Compatible Android system image.

### Step 3: Configure Environment Variables

Open Windows Search and search for:

```text
Edit the system environment variables
```

Select Environment Variables.

Create or verify the following variable:

```text
Variable name: ANDROID_HOME
Variable value: C:\Users\YourUsername\AppData\Local\Android\Sdk
```

Replace YourUsername with your actual Windows username.

Use the actual SDK location displayed in Android Studio.

Add the following entries to the Path variable:

```text
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\emulator
```

Configure JAVA_HOME if required by the installed JDK.

Restart Command Prompt and verify:

```cmd
echo %ANDROID_HOME%
adb version
java -version
```

---

## 9. Create an Android Emulator

### Step 1
Open Android Studio.

### Step 2
Open Device Manager.

### Step 3
Select Create Device.

### Step 4
Choose Pixel 4.

### Step 5
Select a compatible Android system image.
Android 15 (API 35) can be used as a fallback if a newer emulator image does not start correctly.

### Step 6
Finish creating the emulator.

### Step 7
Press the Play button to start the emulator.

### Step 8
Check the emulator connection:
```cmd
adb devices

Example:
List of devices attached
emulator-5554    device

Check whether Android has completed startup:
```cmd
adb shell getprop sys.boot_completed
adb shell service check activity
```
Expected results:
```text
1
Service activity: found
```
---

## 10. Firebase Configuration

IndigiPet uses Firebase for user authentication and cloud data storage.


### Step 1: Obtain Firebase Access

Open:

https://console.firebase.google.com/

Request authorized access from the Firebase project owner.

### Step 2: Select the Correct Project

Select:

```text
indigipetproject
```

### Step 3: Download Firebase Configuration

Open:

Project Settings > General > Your Apps

Select the Android application:

```text
com.indigipet
```

Download:

```text
google-services.json
```

### Step 4: Add the Configuration File

Place the file inside:

```text
C:\IP\android\app\google-services.json
```

### Step 5: Configure Authentication

Open:

Firebase Console > Authentication > Sign-in method

Enable or verify:

- Email/Password authentication.
- Email verification flow.
- Phone authentication and MFA configuration where supported.

SMS MFA may require Firebase Authentication with Identity Platform and appropriate billing configuration.

### Step 6: Configure Firestore

Open:

Firebase Console > Firestore Database

Verify that the database exists and the approved security rules are published.

### Step 7: Verify Firebase Connection

Run the application.

Create a test account and verify that it appears in:

```text
Firebase Authentication > Users
```

Check the corresponding user document in:

```text
Firestore Database > users
```

Never share Firebase administrative credentials, service account private keys, passwords, or verification codes.

---

## 11. Firebase Database Structure

Firebase Authentication provides each user with a unique user ID (UID).

The UID identifies the user's Firestore document.

Example database structure:
Firestore Database
|
|-- users
|   |
|   |-- userUID
|       |
|       |-- name
|       |-- username
|       |-- email
|       |
|       |-- game
|       |   |-- xp
|       |   |-- coins
|       |   |-- hunger
|       |   |-- friendship
|       |   |-- hungerUpdatedAt
|       |   |-- friendshipUpdatedAt
|       |
|       |-- termsConsent
|           |-- version
|           |-- acceptedAt

This structure is an example of the development database.

Verify the actual fields in Firebase Console before making database changes.

### Firebase Authentication

Firebase Authentication manages:

- Account creation.
- User login.
- Password management.
- Email verification.
- Authentication state.
- Account deletion.

### Firebase Firestore

Firestore stores:

- User profile information.
- Game progress.
- XP and coins.
- Hunger and friendship values.
- Learning progress.
- Terms of Service acceptance.

---

React Native handles the application interface.

Firebase handles user authentication and cloud storage.

Audio and image resources are included in the application.

Metro provides the JavaScript bundle during development.

Gradle builds the Android application.

---

## 13. Project Folder Structure

```text
IndigiPet/
|
|-- android/
|   |-- app/
|       |-- google-services.json
|       |-- src/
|           |-- main/
|               |-- res/
|                   |-- raw/
|
|-- assets/
|   |-- audio/
|   |   |-- numbers/
|   |   |-- food/
|   |
|   |-- icons/
|   |-- images/
|       |-- esiban-head.svg
|
|-- src/
|   |-- screens/
|   |   |-- WelcomeScreen.tsx
|   |   |-- LoginScreen.tsx
|   |   |-- TermsAcceptanceScreen.tsx
|   |   |-- SettingsScreen.tsx
|   |   |-- legalDocuments.ts
|   |   |-- Other application screens
|   |
|   |-- services/
|   |   |-- authService.ts
|   |   |-- gameService.ts
|   |   |-- audioService.ts
|   |   |-- quizService.ts
|   |   |-- quizEngine.ts
|   |   |-- accountDeletionService.ts
|   |
|   |-- data/
|       |-- quizWords.ts
|
|-- functions/
|-- App.tsx
|-- index.js
|-- metro.config.js
|-- package.json
|-- package-lock.json
|-- README.md
```

This is a simplified project structure.

Confirm exact filenames and locations in the latest repository.

The functions folder contains earlier Cloud Functions work and is not required for direct account deletion.

---

## 14. Important Application Files

| File | Purpose |
|---|---|
| App.tsx | Main application navigation and authentication flow |
| WelcomeScreen.tsx | Welcome screen and Esiban artwork |
| LoginScreen.tsx | Login and password reset |
| TermsAcceptanceScreen.tsx | Terms acceptance and Firebase consent storage |
| SettingsScreen.tsx | Account settings, privacy, sign-out and deletion |
| legalDocuments.ts | Terms of Service and Privacy Policy |
| authService.ts | Authentication services |
| gameService.ts | Virtual pet and game progress |
| audioService.ts | Audio playback |
| quizService.ts | Quiz-related services |
| quizEngine.ts | Quiz logic |
| quizWords.ts | Vocabulary and audio mappings |
| accountDeletionService.ts | Direct Firebase account deletion |
| metro.config.js | Metro and SVG configuration |
| package.json | Project dependencies |
| package-lock.json | Locked dependency versions |

---

## 15. Esiban Image Configuration

The updated Esiban head is used on the Welcome and Login screens.

Expected image location:
```text
assets/images/esiban-head.svg
```
The exact filename must match the import in the application.

Example SVG import:

```tsx
import EsibanHead from '../../assets/images/esiban-head.svg';
```

Example usage:

```tsx
<EsibanHead width={100} height={90} />
```

The application uses React Native SVG and React Native SVG Transformer.

Check the installed packages:

```cmd
npm ls react-native-svg react-native-svg-transformer
```

The following versions were observed during development:

```text
react-native-svg: 15.16.1
react-native-svg-transformer: 1.5.3
```

---

## 16. Audio Configuration

The application contains Ojibwe pronunciation recordings for Numbers and Food.

### Audio Source Folders

```text
assets/audio/numbers/
assets/audio/food/
```

### Android Audio Resource Folder

```text
android/app/src/main/res/raw/
```

Android audio resources must be packaged in the raw folder for the current audio playback implementation.

### Step 1: Create the Raw Folder

```cmd
cd C:\IP
if not exist android\app\src\main\res\raw mkdir android\app\src\main\res\raw
```

### Step 2: Copy Numbers Audio

```cmd
robocopy assets\audio\numbers android\app\src\main\res\raw *.mp3 *.wav /R:1 /W:1
```

### Step 3: Copy Food Audio

```cmd
robocopy assets\audio\food android\app\src\main\res\raw *.mp3 *.wav /R:1 /W:1
```

### Step 4: Verify Audio Filenames

Audio filenames must:

- Use lowercase letters.
- Use underscores instead of spaces.
- Match the vocabulary mappings.
- Use Android-compatible audio formats.
- Have unique resource names.

Examples:

```text
number_0010.wav
food_0021.wav
```

Do not keep MP3 and WAV files with the same basename inside the raw folder.

Some WAV recordings may require conversion to 16-bit PCM.

Only assign recordings to vocabulary words when the translation has been confirmed.

### Step 5: Rebuild Android

A native Android rebuild is required after changing packaged audio resources.

```cmd
cd C:\IP
npx react-native run-android --no-packager --port 8081
```

Make sure Metro and the emulator are running before executing this command.

---

## 17. Running the Application

Two terminals are recommended.

### Terminal 1: Start Metro

```cmd
cd C:\IP
npx react-native start --port 8081
```

Wait until Metro displays:

```text
Dev server ready
```

Keep this terminal open.

### Start the Android Emulator

Open Android Studio.

Go to Device Manager and start Pixel 4.

Wait until the emulator has fully started.

### Terminal 2: Connect the Emulator

```cmd
cd C:\IP
adb devices
adb reverse tcp:8081 tcp:8081
```

### First-Time Installation

Run:

```cmd
npx react-native run-android --no-packager --port 8081
```

Wait until the build finishes.

The application should open on the emulator.

### Launch an Already Installed Application

If IndigiPet is already installed, use:

```cmd
adb reverse tcp:8081 tcp:8081
adb shell am force-stop com.indigipet
adb shell am start -n com.indigipet/.MainActivity
```

### Reload the Application

After making JavaScript or TypeScript changes, save the files.

Metro normally reloads the application automatically.

You can also press:

```text
r
```

Inside the Metro terminal.

Native dependency changes and Android resource changes require a rebuild.

---

## 18. Terms of Service Implementation

Terms acceptance is stored in the user's Firestore document.

Example:

```text
users/{uid}/termsConsent
```

The termsConsent field contains:

```text
version
acceptedAt
```

The current Terms version used in the supplied source is:

```text
2026-10-26
```

### First-Time Login

1. The user logs in.
2. The application checks saved Terms acceptance.
3. The Terms screen appears if consent is missing or outdated.
4. The user reads the Terms.
5. The user selects the agreement checkbox.
6. The user presses Agree & Continue.
7. Firebase saves the consent.
8. The user enters the application.

### Returning Login

1. The user logs in.
2. The application reads the saved Terms version.
3. If the saved version matches the current version, the Terms screen is skipped.
4. The user enters the application.

If the client approves a new Terms version, update the version consistently in the acceptance screen and authentication routing logic.

Do not bypass Terms acceptance when the consent status cannot be verified.

---

## 19. Account Deletion Implementation

The final account deletion design uses:

```text
src/services/accountDeletionService.ts
src/screens/SettingsScreen.tsx
```

### Deletion Process

1. The user presses Delete Account.
2. A confirmation message appears:

   "Your account will be permanently deleted."

3. The user can select Cancel or Delete.
4. If Delete is selected, the application attempts to remove the Firestore profile.
5. The Firebase Authentication account is deleted.
6. Firebase signs out the deleted user.
7. A successful deletion message appears.

### Important Information

- Account deletion is permanent.
- No email request is required.
- No support email password is required.
- Deployed Cloud Functions are not required.
- The user may need to sign in again for security verification.
- If authentication deletion fails, the service attempts to restore the deleted profile.
- Profile restoration can also fail and must be handled appropriately.
- Firestore subcollections are not automatically deleted with their parent document.
- Any additional user data must be identified and removed separately.

Use a disposable test account when testing deletion.

---

## 20. Firebase Security and Privacy

The application uses Firebase Authentication to manage user credentials.

Firestore security rules should ensure that users can only access their own information.

Example ownership rule:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /users/{userId} {

      allow read, write: if
        request.auth != null &&
        request.auth.uid == userId;

    }
  }
}
```

This is a simplified example, not a complete production security policy.

Review the currently published rules before making changes.

Additional security requirements:

- Do not store plaintext passwords.
- Do not publish private Firebase keys.
- Do not expose real user information.
- Do not share SMS verification codes.
- Restrict administrative access.
- Verify user ownership before accessing private data.
- Review XP and coin validation before production release.
- Verify single-device enforcement.
- Review all data locations for account deletion.
- Review privacy documents against actual application behavior.

---

## 21. Testing the Application

### Automated Checks

Run:

```cmd
cd C:\IP
npm run lint
npm test -- --watch=false
npx tsc --noEmit
```

Review and resolve relevant errors before release.

### Manual Testing Checklist

#### Authentication

- [ ] Create a new account.
- [ ] Verify email.
- [ ] Log in with correct credentials.
- [ ] Test incorrect credentials.
- [ ] Test Forgot Password.
- [ ] Test SMS MFA where configured.
- [ ] Sign out successfully.

#### Terms of Service

- [ ] Terms appear for a new user.
- [ ] Agreement checkbox works.
- [ ] Acceptance is saved in Firestore.
- [ ] Sign out and log in again.
- [ ] Confirm the same Terms version is not shown again.

#### Welcome and Login

- [ ] Updated Esiban head appears on Welcome.
- [ ] Updated Esiban head appears on Login.
- [ ] Navigation buttons work.
- [ ] Layout fits the Pixel 4 screen.

#### Home Screen

- [ ] Esiban appears correctly.
- [ ] Hunger bar displays correctly.
- [ ] Friendship bar displays correctly.
- [ ] XP displays correctly.
- [ ] Coin balance displays correctly.
- [ ] Level displays correctly.

#### Learning

- [ ] Numbers category opens.
- [ ] Food category opens.
- [ ] Vocabulary displays correctly.
- [ ] English translations display correctly.
- [ ] Pronunciation audio plays.

#### Quiz

- [ ] Quiz questions appear.
- [ ] Listen button works.
- [ ] Answer buttons work.
- [ ] Correct answer feedback appears.
- [ ] Incorrect answer feedback appears.
- [ ] Next Question button works.
- [ ] Results appear.
- [ ] Rewards are saved correctly.

#### Settings

- [ ] Account information appears.
- [ ] Privacy Policy opens.
- [ ] Sign Out works.
- [ ] Delete Account confirmation appears.
- [ ] Cancel prevents deletion.
- [ ] Confirm deletion using a disposable account.
- [ ] Verify the deleted account is removed from Authentication.
- [ ] Verify the corresponding Firestore profile is removed.
- [ ] Confirm the application returns to Welcome.

#### Saved Progress

- [ ] Complete a learning activity.
- [ ] Earn XP and coins.
- [ ] Sign out.
- [ ] Sign in again.
- [ ] Confirm progress is restored.

---

## 22. Troubleshooting

### Problem 1: Metro Is Not Starting

Stop Metro using Ctrl+C.

Run:

```cmd
cd C:\IP
npx react-native start --reset-cache --port 8081
```

Wait until the development server is ready.

### Problem 2: Port 8081 Is Already in Use

Check the process using port 8081:

```cmd
netstat -ano | findstr :8081
```

If the process is an existing Metro server for this project, reuse it.

If necessary, stop the identified Metro process after confirming its PID.

```cmd
taskkill /PID PROCESS_ID /F
```

Replace PROCESS_ID with the correct process ID.

Do not terminate unrelated processes.

### Problem 3: Emulator Is Not Connected

Run:

```cmd
adb devices
```

If the emulator is not detected:

```cmd
adb kill-server
adb start-server
adb devices
```

Restart the emulator if necessary.

### Problem 4: Application Cannot Connect to Metro

Run:

```cmd
adb reverse tcp:8081 tcp:8081
adb shell am force-stop com.indigipet
adb shell am start -n com.indigipet/.MainActivity
```

Make sure Metro is running on port 8081.

### Problem 5: Metro HTTP 500 Error

Stop Metro.

Run a standalone bundle test:

```cmd
cd C:\IP
npx react-native bundle --platform android --dev true --entry-file index.js --bundle-output "%TEMP%\indigipet-debug.bundle" --reset-cache
```

Check whether the bundle was created:

```cmd
dir "%TEMP%\indigipet-debug.bundle"
```

On December 9, 2026, the standalone bundle completed successfully.

Observed bundle size:

```text
5,309,416 bytes
```

If bundling succeeds, restart Metro and reconnect the emulator.

If bundling fails, review the first error message.

Do not modify Metro's internal dependency files.

### Problem 6: Android Build Failed

Run:

```cmd
cd C:\IP\android
gradlew.bat clean
cd ..
```

Start Metro and rebuild:

```cmd
npx react-native run-android --no-packager --port 8081
```

### Problem 7: Audio Is Not Playing

Check:

- Audio file exists.
- Audio filename matches quizWords.ts.
- Audio is included in the Android raw folder.
- Audio format is compatible.
- Device volume is enabled.
- Duplicate Android resource names are removed.

Rebuild Android after changing audio resources.

### Problem 8: Firebase Login Is Not Working

Check:

- Internet connection.
- Correct Firebase project.
- Correct google-services.json file.
- Email/Password authentication is enabled.
- Firestore security rules.
- Email verification status.
- MFA configuration where applicable.

### Problem 9: SVG Image Is Not Displaying

Check:

- Image exists in the correct folder.
- Import path is correct.
- SVG packages are installed.
- Metro SVG configuration is correct.

Restart Metro with reset-cache.

### Problem 10: Emulator Is Slow or Stuck

- Close unnecessary applications.
- Check available RAM.
- Use Pixel 4.
- Try Cold Boot in Android Studio.
- Verify hardware virtualization.
- Try a compatible Android system image.

Do not wipe emulator data without checking whether saved test data is needed.

### Additional Diagnostic Commands

```cmd
adb devices
adb reverse --list
adb shell getprop sys.boot_completed
adb shell service check activity
adb logcat -d -s ReactNativeJS:E ReactNative:E AndroidRuntime:E
npx react-native doctor
```

---

## 23. Build the Android APK

### Step 1: Open Android Folder

```cmd
cd C:\IP\android
```

### Step 2: Build Debug APK

```cmd
gradlew.bat assembleDebug
```

### Step 3: Locate the APK

```text
C:\IP\android\app\build\outputs\apk\debug\app-debug.apk
```

### Step 4: Install the APK

Connect the Android device or emulator.

Run:

```cmd
adb install -r "C:\IP\android\app\build\outputs\apk\debug\app-debug.apk"
```

The debug APK is intended for development and testing.

It normally requires Metro to load the JavaScript bundle.

A signed release APK or Android App Bundle requires separate release configuration and testing.

---

## 24. Final Application Demonstration

The following sequence can be used during the final client meeting.

### Step 1: Welcome Screen

Show:

- IndigiPet branding.
- Updated Esiban head.
- Login button.
- Create Account button.

### Step 2: Authentication

Show:

- Login screen.
- Updated Esiban artwork.
- Email and password login.
- Forgot Password option.

### Step 3: Terms of Service

Explain:

- New users must accept the Terms.
- Acceptance is saved in Firebase.
- Returning users do not need to accept the same version again.

### Step 4: Home Screen

Show:

- Esiban.
- Hunger bar.
- Friendship bar.
- XP.
- Level.
- Coins.

### Step 5: Learning Screen

Show:

- Numbers category.
- Food category.
- Ojibwe words.
- English translations.
- Pronunciation audio.

### Step 6: Quiz

Show:

- Quiz questions.
- Audio playback.
- Correct answer feedback.
- Incorrect answer feedback.
- Quiz results.
- Rewards.

### Step 7: Settings

Show:

- Account information.
- Privacy Policy.
- Language credits.
- Sign Out.
- Delete Account confirmation.

Cancel account deletion during the live demonstration to protect the demonstration account.

### Step 8: Firebase

Show authorized demonstration data in Firebase Console:

- Test Authentication account.
- Firestore user profile.
- Game progress.
- Saved Terms acceptance.

Do not display real user information or private credentials.

---

## 25. GitHub and Version Control

### Check Current Changes

```cmd
cd C:\IP
git status
```

### Check Current Branch

```cmd
git branch --show-current
```

### View Changes

```cmd
git diff
```

### Create a New Branch

```cmd
git switch -c feature/update-indigipet
```

### Stage Changes

```cmd
git add .
```

Review staged files before committing.

Do not commit passwords, administrative private keys, generated build files, or private user data.

### Commit Changes

```cmd
git commit -m "Update IndigiPet application"
```

### Push Changes

```cmd
git push
```

For a new branch:

```cmd
git push -u origin feature/update-indigipet
```

### View Commit History

```cmd
git log --oneline
```

Follow the team's approved branch and pull request process.

---

## 26. Project Scope

### Included in the Project

- Android mobile application.
- User authentication.
- Firebase integration.
- Virtual pet.
- Hunger and friendship bars.
- Numbers and Food learning categories.
- Pronunciation audio.
- Interactive quizzes.
- XP and level progression.
- Coin rewards.
- Saved progress.
- Terms of Service.
- Privacy Policy.
- Account deletion.
- User and technical documentation.

### Outside the Current Project Scope

- iOS application.
- Web application.
- Premium subscriptions.
- Online shop.
- Advanced pet customization.
- Full offline functionality.
- Additional learning categories.
- Advanced animations.

---

## 27. Hosting and Deployment

| Component | Environment |
|---|---|
| Source Code | GitHub |
| Mobile Application | Android |
| Development Environment | Windows and VS Code |
| Emulator | Pixel 4 |
| JavaScript Server | Metro |
| Authentication | Firebase Authentication |
| Database | Firebase Firestore |
| Firebase Development Project | indigipetproject |
| Firebase Client Project | indigipet-de3ae |
| Development Firebase Plan | Spark |

The application is currently documented as a development build.

A public Google Play Store release has not been independently confirmed.

The earlier Cloud Functions prototype is not deployed on the Spark project.

The final direct account deletion design does not depend on that prototype.

---

## 28. Project Handoff

The following resources should be provided during the final project transition:

| Resource | Purpose |
|---|---|
| GitHub Repository | Complete application source code |
| README.md | Installation and development instructions |
| User Manual | Instructions for application users |
| Technical Manual | Technical implementation and maintenance |
| Transition Plan | Project handoff information |
| Final Presentation | Project summary and demonstration |
| Firebase Access | Authentication and database management |
| Audio Assets | Ojibwe pronunciation recordings |
| Image Assets | Esiban artwork and application icons |
| Debug APK | Development testing |
| Testing Checklist | Application verification |

Firebase access should be transferred through authorized account permissions rather than shared passwords.

---

## 29. Maintenance Instructions

Future developers should:

1. Review the README and technical manual.
2. Obtain authorized GitHub and Firebase access.
3. Clone the approved repository.
4. Install the required dependencies.
5. Configure Android Studio.
6. Configure Firebase.
7. Run the application.
8. Test existing features before making changes.
9. Create a separate Git branch for new development.
10. Update documentation after implementing changes.
11. Test changes before merging.
12. Maintain user privacy and data security.

---

## 30. Future Recommendations

Possible future improvements include:

- Additional Ojibwe vocabulary categories.
- More interactive learning activities.
- Additional pet interactions.
- Improved accessibility.
- Production notification integration.
- Improved sound preferences.
- Additional device testing.
- Stronger server-side reward validation.
- Production security testing.
- Client Firebase migration.
- Google Play Store deployment.
- iOS support.

These recommendations are separate from the current project scope.

---

## 31. Language Credits

Chi-miigwech to Corey Whitford for sharing his voice and knowledge.

Written and audio translations were provided by Corey Whitford from Sandy Bay First Nation.

IndigiPet acknowledges that Indigenous languages can vary between communities, families, and speakers.

Some words, spellings, or translations may differ from those used by other speakers.

---

## 32. Helpful Resources

React Native:
https://reactnative.dev/

React Native Environment Setup:
https://reactnative.dev/docs/set-up-your-environment

React:
https://react.dev/

TypeScript:
https://www.typescriptlang.org/

Firebase:
https://firebase.google.com/

React Native Firebase:
https://rnfirebase.io/

Firebase Authentication:
https://firebase.google.com/docs/auth

Firestore:
https://firebase.google.com/docs/firestore

Firestore Security Rules:
https://firebase.google.com/docs/firestore/security/get-started

Firestore Data Deletion:
https://firebase.google.com/docs/firestore/manage-data/delete-data

Android Studio:
https://developer.android.com/studio

Git:
https://git-scm.com/

GitHub:
https://github.com/

---

## 33. Final Handoff Checklist

- [ ] Final source code is committed.
- [ ] Latest approved changes are pushed to GitHub.
- [ ] README is updated.
- [ ] User manual is updated.
- [ ] Technical manual is updated.
- [ ] Transition documentation is prepared.
- [ ] Final presentation is prepared.
- [ ] Application launches successfully.
- [ ] Firebase connection is verified.
- [ ] Welcome and Login artwork is verified.
- [ ] Terms acceptance is verified.
- [ ] Numbers and Food lessons are tested.
- [ ] Pronunciation audio is tested.
- [ ] Quiz and reward functionality are tested.
- [ ] Saved progress is verified.
- [ ] Account deletion is tested with a disposable account.
- [ ] Client access is confirmed.
- [ ] Final demonstration is prepared.

---

## 34. Project Conclusion

IndigiPet combines Ojibwe language learning with virtual pet care to create an interactive and enjoyable learning experience.

The application provides vocabulary lessons, pronunciation recordings, quizzes, rewards, and saved user progress.

The final project documentation provides the information required for future developers to install, run, maintain, and continue developing the application.

The final implementation and Firebase configuration should be verified using the testing and handoff checklists before public distribution.

---
