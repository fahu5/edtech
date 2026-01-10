import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase } from "@/lib/supabaseClient";
import { syncProfile } from "@/lib/profile";

type AuthView = "login" | "signup";

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
  authModal: {
    isOpen: boolean;
    view: AuthView;
  };
  openAuthModal: (view?: AuthView) => void;
  closeAuthModal: () => void;
};

const MOCK_SESSION = {
  access_token: "mock-token",
  refresh_token: "mock-refresh-token",
  expires_in: 3600,
  token_type: "bearer",
  user: {
    id: "demo-user-123",
    email: "demo@example.com",
    created_at: new Date().toISOString(),
    aud: "authenticated",
    role: "authenticated",
    app_metadata: {},
    user_metadata: {
      full_name: "Demo Student",
      class: "7",
    },
    identities: [],
    factors: [],
  },
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; view: AuthView }>({
    isOpen: false,
    view: "login",
  });

  useEffect(() => {
    if (!isSupabaseConfigured) {
      console.warn("Supabase not configured. Using mock session.");
      // @ts-ignore - Mocking session for dev
      setSession(MOCK_SESSION);
      setLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (data.session) {
        setSession(data.session);
        if (data.session.user) {
          syncProfile(data.session.user);
        }
      } else {
        console.warn("No active session. Using mock session for demo.");
        // @ts-ignore - Mocking session for dev
        setSession(MOCK_SESSION);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (nextSession) {
        setSession(nextSession);
        if (nextSession.user) {
          syncProfile(nextSession.user);
        }
      } else {
        // Fallback to mock session on logout
        console.warn("Session cleared. Reverting to mock session.");
        // @ts-ignore
        setSession(MOCK_SESSION);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      loading,
      signOut: async () => {
        try {
          await supabase.auth.signOut({ scope: "local" });
        } catch {
          // ignore; we still clear local state below
        }
        // Instead of null, revert to mock session for demo mode
        // @ts-ignore
        setSession(MOCK_SESSION);
        setLoading(false);
      },
      authModal,
      openAuthModal: (view = "login") => setAuthModal({ isOpen: true, view }),
      closeAuthModal: () => setAuthModal((prev) => ({ ...prev, isOpen: false })),
    }),
    [session, loading, authModal]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
