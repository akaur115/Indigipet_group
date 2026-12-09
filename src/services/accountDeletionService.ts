
import {
  deleteUser,
  getAuth,
} from '@react-native-firebase/auth';

import {
  deleteDoc,
  doc,
  getDoc,
  getFirestore,
  setDoc,
} from '@react-native-firebase/firestore';

export async function deleteIndigiPetAccount():
  Promise<void> {

  const user = getAuth().currentUser;

  if (!user) {
    throw new Error(
      'No account is currently signed in.',
    );
  }

  const db = getFirestore();

  const userRef = doc(
    db,
    'users',
    user.uid,
  );

  // Keep a temporary backup in case
  // Firebase Authentication rejects deletion.
  const snapshot = await getDoc(userRef);
  const previousData = snapshot.data();

  // Delete the user's saved profile,
  // including fields stored in this document.
  await deleteDoc(userRef);

  try {

    // Permanently delete Firebase Auth account.
    // Firebase automatically signs out the user.
    await deleteUser(user);

  } catch (error) {

    // Restore the profile if Auth deletion failed.
    if (previousData !== undefined) {
      try {
        await setDoc(userRef, previousData);
      } catch (restoreError) {
        console.log(
          'PROFILE RESTORE ERROR:',
          restoreError,
        );

        throw new Error(
          'Account deletion could not finish, ' +
          'and your profile could not be restored. ' +
          'Please contact IndigiPet support.',
        );
      }
    }

    throw error;
  }
}
