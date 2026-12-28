
"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "../../utils/supabase/client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) {
        throw loginError;
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to log in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5ef] px-5 py-12 text-[#183a30]">
      <div className="w-full max-w-md border border-[#e4e2d9] bg-white p-8 shadow-sm sm:p-10">
        <Link href="/" className="font-serif text-3xl">
          yourssherpa<span className="text-[#d8b98f]">.</span>
        </Link>

        <p className="mt-8 text-xs font-bold tracking-[0.2em] text-[#a17e53]">
          WELCOME BACK
        </p>

        <h1 className="mt-3 font-serif text-4xl">
          Sign in to continue.
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#777d72]">
          Enter your registered email and password to access your account.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full border border-[#deded5] px-4 py-3 text-sm outline-none focus:border-[#183a30]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="w-full border border-[#deded5] px-4 py-3 text-sm outline-none focus:border-[#183a30]"
            />
          </div>

          {error && (
            <p className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#183a30] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#285848] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-7 text-center text-xs text-[#777d72]">
          New to Yourssherpa?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#a17e53] hover:underline"
          >
            Create an account
          </Link>
        </p>

        <Link
          href="/"
          className="mt-8 block text-center text-xs text-[#a17e53] hover:underline"
        >
          ← Back to website
        </Link>
      </div>
    </main>
  );
}