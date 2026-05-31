"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { showToast } from "@/components/ui/toast";

async function loginClient(email: string, password: string, next: string) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, next }),
  });
  return res.json();
}

export function LoginForm({ next }: { next: string }) {
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, start] = useTransition();
  const router = useRouter();

  const isEmailValid = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password && password.length >= 6;
  const canSubmit = isEmailValid && isPasswordValid && !pending;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!isEmailValid) {
      setError("Please enter a valid email address");
      showToast("Invalid email address", "error");
      return;
    }

    if (!isPasswordValid) {
      setError("Password must be at least 6 characters");
      showToast("Password too short", "error");
      return;
    }

    setError("");

    start(async () => {
      const res = await loginClient(email, password, next);
      if (res.error) {
        setError(res.error);
        showToast(res.error, "error");
      } else {
        showToast("Signed in successfully!", "success", 2000);
        router.push(res.redirect ?? "/portal");
        router.refresh();
      }
    });
  };

  return (
    <form className="mt-8 space-y-5 w-full max-w-sm" onSubmit={handleSubmit}>
      <Input
        name="email"
        type="email"
        label="Email Address"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError("");
        }}
        showValidation
        disabled={pending}
        required
      />
      
      <Input
        name="password"
        type="password"
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setError("");
        }}
        showValidation
        disabled={pending}
        required
      />

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="text-red-600 font-semibold text-sm">{error}</div>
        </div>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={!canSubmit}
        size="lg"
      >
        {pending ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Signing in…
          </div>
        ) : (
          "Sign In"
        )}
      </Button>

      <p className="text-xs text-[var(--voci-navy)]/60 text-center mt-4">
        Demo credentials: <code className="bg-gray-100 px-1 rounded">founder@voci.demo</code> / <code className="bg-gray-100 px-1 rounded">voci-demo-2026</code>
      </p>
    </form>
  );
}
