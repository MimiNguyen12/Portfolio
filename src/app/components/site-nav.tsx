"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function SiteNav() {
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [adminUserId, setAdminUserId] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      return;
    }

    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setAuthError(null);
    });

    void supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        setAuthError(error.message);
        return;
      }

      setUser(data.session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      return;
    }

    let active = true;
    void createClient()
      .from("site_admins")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) {
          return;
        }

        if (error) {
          setAuthError(error.message);
          return;
        }

        setAdminUserId(data?.user_id ?? null);
      });

    return () => {
      active = false;
    };
  }, [user]);

  async function signOut() {
    setAuthError(null);

    try {
      const { error } = await createClient().auth.signOut();
      if (error) {
        setAuthError(error.message);
      }
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : "Could not sign out.",
      );
    }
  }

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <Link className="wordmark" href="/">
        Phuong Mai Nguyen <span>· Architecture notebook</span>
      </Link>
      <div className="nav-actions">
        <div className="nav-links">
          <Link href="/">Architecture</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/community">Community</Link>
          <Link href="/games">Games</Link>
        </div>
        {user && adminUserId === user.id && (
          <Link className="auth-nav-button" href="/admin">
            Admin
          </Link>
        )}
        {user ? (
          <button className="auth-nav-button" onClick={signOut} type="button">
            Sign out
          </button>
        ) : (
          <Link className="auth-nav-button" href="/login">
            Sign in
          </Link>
        )}
      </div>
      {authError && (
        <p className="nav-auth-error" role="status">
          {authError}
        </p>
      )}
    </nav>
  );
}
