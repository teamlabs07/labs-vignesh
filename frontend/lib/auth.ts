import { supabase } from "./supabase";
import type { AuthError, User } from "@supabase/supabase-js";

export interface AuthResponse {
  user?: User | null;
  error?: AuthError | null;
  success: boolean;
  message: string;
}

// Sign up with email and password
export const signUpWithEmail = async (
  email: string,
  password: string,
  name: string
): Promise<AuthResponse> => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });

    if (error) {
      return {
        success: false,
        message: error.message,
        error,
      };
    }

    return {
      success: true,
      message: "Check your email for confirmation link",
      user: data.user,
    };
  } catch (error) {
    return {
      success: false,
      message: "An unexpected error occurred",
      error: error as AuthError,
    };
  }
};

// Sign in with email and password
export const signInWithEmail = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return {
        success: false,
        message: error.message,
        error,
      };
    }

    return {
      success: true,
      message: "Successfully signed in",
      user: data.user,
    };
  } catch (error) {
    return {
      success: false,
      message: "An unexpected error occurred",
      error: error as AuthError,
    };
  }
};

// Sign in with Google
export const signInWithGoogle = async (): Promise<AuthResponse> => {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      return {
        success: false,
        message: error.message,
        error,
      };
    }

    return {
      success: true,
      message: "Redirecting to Google...",
    };
  } catch (error) {
    return {
      success: false,
      message: "An unexpected error occurred",
      error: error as AuthError,
    };
  }
};

// Sign out
export const signOut = async (): Promise<AuthResponse> => {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return {
        success: false,
        message: error.message,
        error,
      };
    }

    return {
      success: true,
      message: "Successfully signed out",
    };
  } catch (error) {
    return {
      success: false,
      message: "An unexpected error occurred",
      error: error as AuthError,
    };
  }
};

// Get current user
export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
};

// Reset password
export const resetPassword = async (email: string): Promise<AuthResponse> => {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });

    if (error) {
      return {
        success: false,
        message: error.message,
        error,
      };
    }

    return {
      success: true,
      message: "Password reset email sent",
    };
  } catch (error) {
    return {
      success: false,
      message: "An unexpected error occurred",
      error: error as AuthError,
    };
  }
};
