"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          console.error("Auth callback error:", error);
          router.push("/auth?error=" + encodeURIComponent(error.message));
          return;
        }

        if (data.session) {
          // Successfully authenticated, redirect to dashboard or home
          router.push("/");
        } else {
          // No session found, redirect back to auth
          router.push("/auth");
        }
      } catch (error) {
        console.error("Unexpected error in auth callback:", error);
        router.push(
          "/auth?error=" + encodeURIComponent("Authentication failed")
        );
      }
    };

    handleAuthCallback();
  }, [router]);

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto"></div>
        <p
          className="mt-4 text-white/70"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          Completing authentication...
        </p>
      </div>
    </div>
  );
}
