"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { isRegistrationRole, type RegistrationRole } from "@/lib/roles";

const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

export function SignUpForm() {
  const router = useRouter();
  const [role, setRole] = useState<RegistrationRole>("customer");
  const [pending, setPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");
    if (!passwordPattern.test(password)) {
      setErrorMessage("Use at least 6 characters, including an uppercase and a lowercase letter.");
      return;
    }

    setPending(true);
    const image = String(formData.get("image") ?? "").trim();
    try {
      const result = await authClient.signUp.email({
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        password,
        image: image || undefined,
        role,
        callbackURL: "/",
      });

      if (result.error) {
        setErrorMessage(result.error.message ?? "Unable to create your account. Please try again.");
        return;
      }

      toast.success("Account created. Sign in to continue.");
      router.replace("/sign-in");
      router.refresh();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unable to create your account. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-red">Join the table</p>
        <CardTitle className="text-3xl">Create your account</CardTitle>
        <CardDescription>Tell us a little about yourself to get started.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <Input name="name" label="Full name" autoComplete="name" maxLength={100} required />
          <Input name="email" type="email" label="Email address" autoComplete="email" required />
          <Input
            name="password"
            type="password"
            label="Password"
            autoComplete="new-password"
            hint="At least 6 characters, with uppercase and lowercase letters."
            minLength={6}
            maxLength={128}
            required
          />
          <Input
            name="image"
            type="url"
            label="Profile image (optional)"
            placeholder="https://example.com/photo.jpg"
            autoComplete="url"
          />
          <div className="grid gap-2">
            <label htmlFor="account-role" className="text-sm font-bold text-ink">Account type</label>
            <Select value={role} onValueChange={(value) => {
              if (isRegistrationRole(value)) setRole(value);
            }}>
              <SelectTrigger id="account-role" aria-label="Account type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="customer">Customer</SelectItem>
                <SelectItem value="vendor">Vendor</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {errorMessage && <p className="text-sm font-medium text-red" role="alert">{errorMessage}</p>}
          <Button type="submit" className="mt-1 w-full" disabled={pending}>
            {pending && <LoaderCircle size={17} className="animate-spin" />}
            Create account
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-ink/60">
          Already have an account? <Link href="/sign-in" className="font-bold text-red hover:text-red-dark">Sign in</Link>
        </p>
      </CardContent>
    </Card>
  );
}
