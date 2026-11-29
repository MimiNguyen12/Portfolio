"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type LoginFormProps = {
  isConfigured: boolean;
  initialError?: "callback" | "configuration";
};

const errorMessages = {
  callback:
    "Google sign-in could not be completed. Please try again or check your provider configuration.",
  configuration:
    "Supabase is not configured. Add the project URL and publishable key to your environment.",
};

export default function LoginForm({
  isConfigured,
  initialError,
}: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(
    initialError ? errorMessages[initialError] : "",
  );

  async function signInWithGoogle() {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const { error } = await createClient().auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setErrorMessage(error.message);
        setIsLoading(false);
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not start Google sign-in.",
      );
      setIsLoading(false);
    }
  }

  return (
    <div className="login-card">
      <p className="eyebrow">Welcome</p>
      <h1>Sign in</h1>
      <p className="login-copy">
        Continue with your Google account to sign in.
      </p>
      <button
        className="google-button"
        disabled={!isConfigured || isLoading}
        onClick={signInWithGoogle}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 48 48">
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.55 5.86c4.4-4.06 7.22-10.04 7.22-17.51Z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.91-5.79l-7.55-5.86c-2.1 1.41-4.79 2.24-8.36 2.24-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
          />
        </svg>
        {isLoading ? "Connecting to Google..." : "Continue with Google"}
      </button>
      {!isConfigured && !errorMessage && (
        <p className="login-error" role="status">
          Supabase is not configured. Add the project URL and publishable key to
          your environment.
        </p>
      )}
      {errorMessage && (
        <p className="login-error" role="alert">
          {errorMessage}
        </p>
      )}
      <p className="login-note">
        By continuing, you agree to use this site responsibly.
      </p>
    </div>
  );
}
