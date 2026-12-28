import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth, isFirebaseConfigured } from "@/lib/firebase";

interface AuthContextValue {
  user: User | null;
  /** True until Firebase has told us whether someone is signed in. */
  loading: boolean;
  configured: boolean;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const NOT_CONFIGURED =
  "Sign-up isn't set up yet: add your Firebase keys to the .env file (see .env.example).";

function requireAuth() {
  if (!auth) throw new Error(NOT_CONFIGURED);
  return auth;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  // Bumped to re-render consumers when the user's profile changes in place.
  const [, setProfileVersion] = useState(0);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  const signUp = async (name: string, email: string, password: string) => {
    const a = requireAuth();
    // Firebase stores and hashes the password; it never touches our code or repo.
    const cred = await createUserWithEmailAndPassword(a, email, password);
    await updateProfile(cred.user, { displayName: name });
    // updateProfile changes the user object in place without firing
    // onAuthStateChanged, so nudge React to re-render with the new name.
    setUser(cred.user);
    setProfileVersion((v) => v + 1);
  };

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(requireAuth(), email, password);
  };

  const signOut = async () => {
    await firebaseSignOut(requireAuth());
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, configured: isFirebaseConfigured, signUp, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

/** Turns Firebase error codes into messages a person can act on. */
export function authErrorMessage(err: unknown): string {
  if (err instanceof FirebaseError) {
    switch (err.code) {
      case "auth/email-already-in-use":
        return "An account with this email already exists. Try signing in instead.";
      case "auth/invalid-email":
        return "That email address doesn't look right.";
      case "auth/weak-password":
        return "That password is too weak. Use at least 8 characters.";
      case "auth/password-does-not-meet-requirements":
        // Firebase's message lists what the project's password policy is missing.
        return (
          err.message.match(/\[(.*)\]/)?.[1] ??
          "That password doesn't meet the requirements. Try a longer one with a mix of letters, numbers and symbols."
        );
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return "Email or password is incorrect.";
      case "auth/too-many-requests":
        return "Too many attempts. Wait a minute and try again.";
      case "auth/network-request-failed":
        return "Couldn't reach the server. Check your connection and try again.";
      case "auth/operation-not-allowed":
        return "Email sign-up is turned off for this Firebase project. Enable Email/Password in the Firebase console.";
      default:
        return "Something went wrong. Please try again.";
    }
  }
  if (err instanceof Error) return err.message;
  return "Something went wrong. Please try again.";
}
