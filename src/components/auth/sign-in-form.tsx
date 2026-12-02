"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

const googleEnabled = Boolean(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);

export function SignInForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [redirectTo] = useState(() => {
    if (typeof window === "undefined") {
      return "/";
    }

    const next = new URLSearchParams(window.location.search).get("next");
    return next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    try {
      const result = await authClient.signIn.email({
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
        callbackURL: redirectTo,
      });

      if (result.error) {
        setErrorMessage(result.error.message ?? "Unable to sign in. Check your details and try again.");
        return;
      }

      router.replace(redirectTo);
      router.refresh();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unable to sign in. Please try again.");
    } finally {
      setPending(false);
    }
  }

  async function handleGoogleSignIn() {
    setPending(true);
    setErrorMessage("");
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: redirectTo,
      });
      if (result.error) {
        setErrorMessage(result.error.message ?? "Google sign-in could not be started.");
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Google sign-in could not be started.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-red">Welcome back</p>
        <CardTitle className="text-3xl">Sign in to PizzaHub</CardTitle>
        <CardDescription>Pick up where your next great meal begins.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <Input name="email" type="email" label="Email address" autoComplete="email" required />
          <Input name="password" type="password" label="Password" autoComplete="current-password" required />
          {errorMessage && <p className="text-sm font-medium text-red" role="alert">{errorMessage}</p>}
          <Button type="submit" className="mt-1 w-full" disabled={pending}>
            {pending && <LoaderCircle size={17} className="animate-spin" />}
            Sign in
          </Button>
        </form>

        {googleEnabled && (
          <>
            <div className="my-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-ink/40">
              <span className="h-px flex-1 bg-ink/10" />or continue with<span className="h-px flex-1 bg-ink/10" />
            </div>
            <Button type="button" variant="outline" className="w-full" disabled={pending} onClick={handleGoogleSignIn}>
              <span className="font-bold text-red">G</span>
              Google
            </Button>
          </>
        )}

        <p className="mt-6 text-center text-sm text-ink/60">
          New to PizzaHub? <Link href="/sign-up" className="font-bold text-red hover:text-red-dark">Create an account</Link>
        </p>
      </CardContent>
    </Card>
  );
}
