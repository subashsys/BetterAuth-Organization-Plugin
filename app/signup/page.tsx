"use client";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { AuthCard } from "../components/auth-card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setPending(true);

    const { error } = await authClient.signUp.email(
      {
        name: name,
        email: email,
        password: password,
      },
      {
        onSuccess: () => {
          router.push("/login");
        },
        onError: (ctx) => {
          setPending(false);
          setError(ctx.error.message);
        },
      }
    );

    if (error) setPending(false);
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Start sharing notes with your team."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-indigo-600 transition-colors hover:text-indigo-700"
          >
            Log in
          </Link>
        </>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="signup-name"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Name
          </label>
          <Input
            id="signup-name"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Jane Doe"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </div>
        <div>
          <label
            htmlFor="signup-email"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Email address
          </label>
          <Input
            id="signup-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>
        <div>
          <label
            htmlFor="signup-password"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <Input
            id="signup-password"
            type="password"
            name="password"
            autoComplete="new-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : null}
          {pending ? "Signing up..." : "Sign up"}
        </Button>
      </form>
    </AuthCard>
  );
}
