import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  EmailAuthProvider,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithCredential,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { Timestamp, doc, getDoc, onSnapshot, serverTimestamp, updateDoc, writeBatch } from "firebase/firestore";
import { auth, db } from "../../lib/firebase";

export type Profile = {
  uid: string;
  username: string;
  displayName: string;
  bio: string;
  photoURL: string | null;
  bannerURL: string | null;
  createdAt: Timestamp | null;
};

type Ctx = {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  verified: boolean;
  register: (email: string, password: string, username: string, displayName: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  refreshUser: () => Promise<void>;
  saveProfile: (displayName: string, bio: string) => Promise<void>;
  deleteAccount: (password: string) => Promise<void>;
};

const AuthCtx = createContext<Ctx | null>(null);

export function useAuth() {
  const v = useContext(AuthCtx);
  if (!v) throw new Error("useAuth must be used inside AuthProvider");
  return v;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setVerified(!!u?.emailVerified);
      if (!u) {
        setProfile(null);
        setLoading(false);
      }
    });
  }, []);

  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(
      doc(db, "users", user.uid),
      (snap) => {
        setProfile(snap.exists() ? (snap.data() as Profile) : null);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsub;
  }, [user?.uid]);

  const value: Ctx = {
    user,
    profile,
    loading,
    verified,

    async register(email, password, username, displayName) {
      const uname = username.trim().toLowerCase();
      const taken = await getDoc(doc(db, "usernames", uname));
      if (taken.exists()) throw new Error("username-taken");
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      try {
        const batch = writeBatch(db);
        batch.set(doc(db, "usernames", uname), { uid: cred.user.uid });
        batch.set(doc(db, "users", cred.user.uid), {
          uid: cred.user.uid,
          username: uname,
          displayName: displayName.trim(),
          bio: "",
          photoURL: null,
          bannerURL: null,
          createdAt: serverTimestamp(),
        });
        await batch.commit();
      } catch (e) {
        await deleteUser(cred.user).catch(() => {});
        throw e;
      }
      await updateProfile(cred.user, { displayName: displayName.trim() }).catch(() => {});
      await sendEmailVerification(cred.user);
    },

    async login(email, password) {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    },

    async logout() {
      await signOut(auth);
    },

    async resetPassword(email) {
      await sendPasswordResetEmail(auth, email.trim());
    },

    async resendVerification() {
      if (auth.currentUser) await sendEmailVerification(auth.currentUser);
    },

    async refreshUser() {
      if (!auth.currentUser) return;
      await auth.currentUser.reload();
      setVerified(auth.currentUser.emailVerified);
    },

    async saveProfile(displayName, bio) {
      if (!auth.currentUser) return;
      await updateDoc(doc(db, "users", auth.currentUser.uid), {
        displayName: displayName.trim(),
        bio: bio.trim(),
      });
    },

    async deleteAccount(password) {
      const u = auth.currentUser;
      if (!u || !u.email) return;
      await reauthenticateWithCredential(u, EmailAuthProvider.credential(u.email, password));
      const batch = writeBatch(db);
      if (profile?.username) batch.delete(doc(db, "usernames", profile.username));
      batch.delete(doc(db, "users", u.uid));
      await batch.commit();
      await deleteUser(u);
    },
  };

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
