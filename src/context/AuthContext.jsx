import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { onAuthStateChanged, signOut, updateProfile } from "firebase/auth";
import { auth } from "@/firebase";
import { isAcBdEmail } from "@/lib/auth-utils";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [flash, setFlash] = useState("");
  const [displayName, setDisplayName] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (current) => {
      if (!current) {
        setUser(null);
        setLoading(false);
        return;
      }

      if (!isAcBdEmail(current.email)) {
        await signOut(auth);
        setUser(null);
        setLoading(false);
        return;
      }

      if (!current.emailVerified) {
        try {
          await current.reload();
          if (current.emailVerified) await current.getIdToken(true);
        } catch {}
      }

      setDisplayName(current.displayName || "");
      setUser(current.emailVerified ? current : null);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
    setFlash("You have been signed out.");
  }, []);

  const clearFlash = useCallback(() => setFlash(""), []);

  const saveName = useCallback(async (name) => {
    const clean = name.trim().slice(0, 60);
    await updateProfile(auth.currentUser, { displayName: clean });
    setDisplayName(clean);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        flash,
        clearFlash,
        signOutUser,
        displayName,
        saveName,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside <AuthProvider>.");
  return value;
}
