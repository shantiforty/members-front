// src/app/login/page.tsx

"use client";

import React, { useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

// ✅ Define Google types instead of using `any`
declare global {
  interface Window {
    google: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: CredentialResponse) => void;
          }) => void;
          renderButton: (
            element: HTMLElement | null,
            options: {
              theme: string;
              size: string;
              shape: string;
              width: number;
            }
          ) => void;
        };
      };
    };
  }
}

interface CredentialResponse {
  credential: string;
  select_by: string;
}

const Login: React.FC = () => {
  const router = useRouter();

  // ✅ useCallback so it's stable and satisfies eslint deps
  const handleResponse = useCallback(
    async (response: CredentialResponse) => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/login`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token: response.credential }),
          }
        );

        const data = await res.json();
        if (data.success) {
          localStorage.setItem("isAuthenticated", "true");
          localStorage.setItem("userEmail", data.email);
          router.push("/ticketing");
        } else {
          alert(data.message);
        }
      } catch (err) {
        console.error(err);
        alert("Google login failed");
      }
    },
    [router]
  );

  useEffect(() => {
    const initGoogle = () => {
      window.google.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
        callback: handleResponse,
      });
      window.google.accounts.id.renderButton(
        document.getElementById("google-login-btn"),
        {
          theme: "outline", // cleaner look
          size: "large",
          shape: "pill",
          width: 250, // fixed width
        }
      );
    };

    if (window.google) {
      initGoogle();
    } else {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.onload = initGoogle;
      document.body.appendChild(script);
    }
  }, [handleResponse]);

  return (
    <div className="login-bg">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-[360px] text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Welcome to Project Coulson
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Sign in with your Google account to continue
        </p>

        <div className="flex justify-center">
          <div id="google-login-btn"></div>
        </div>

        <p className="text-[10px] text-gray-400 mt-10 leading-tight">
          Send Concerns – Internal Use Only <br /> © Projects and Analytics 2025
        </p>
      </div>
    </div>
  );
};

export default Login;
