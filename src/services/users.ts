import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/config/firebase';
import type { UserProfile } from '@/types/user';

export async function createUserProfile(
  uid: string,
  email: string,
  displayName: string
): Promise<void> {
  const userRef = doc(db, 'users', uid);
  const profile: UserProfile = {
    uid,
    email,
    displayName,
    role: 'viewer',
    createdAt: Date.now(),
    emailVerified: false,
  };
  await setDoc(userRef, profile);
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return null;
  return snap.data() as UserProfile;
}

export async function updateUserRole(
  uid: string,
  role: 'admin' | 'viewer'
): Promise<void> {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, { role });
}
