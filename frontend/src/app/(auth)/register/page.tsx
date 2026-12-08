"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  Button,
  buttonVariants,
  Checkbox,
  Field,
  Input,
  Progress,
  useToast,
} from "@/components/ui";
import { ageFromDob, cn } from "@/lib/utils";

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.64v3h3.86c2.26-2.09 3.56-5.17 3.56-8.88Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

const STRENGTH_LABELS = ["Too short", "Weak", "Fair", "Good", "Strong"] as const;

function passwordStrength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (pw.length >= 12) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  const level = Math.min(score, 4);
  return { level, label: STRENGTH_LABELS[level] };
}

export default function RegisterPage() {
  const { toast } = useToast();
  const [firstName, setFirstName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [dob, setDob] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const age = dob ? ageFromDob(dob) : null;
  const ageNum = age ?? 0;

  let dobError: string | undefined;
  if (dob) {
    if (!Number.isFinite(ageNum)) dobError = "Enter a valid date of birth";
    else if (ageNum < 18) dobError = "You must be 18 or older to use SWAP";
    else if (ageNum > 120) dobError = "Enter a valid date of birth";
  }

  const emailInvalid = email.length > 0 && !/^\S+@\S+\.\S+$/.test(email);
  const strength = passwordStrength(password);

  const canSubmit =
    firstName.trim().length > 0 &&
    email.trim().length > 0 &&
    !emailInvalid &&
    password.length >= 8 &&
    dob !== "" &&
    !dobError &&
    consent;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
    toast({
      tone: "success",
      title: "Account created (demo)",
      description: "This is a development build — no real account was created.",
    });
  };

  const handleGoogle = () => {
    toast({
      tone: "info",
      title: "Google sign-up (demo)",
      description: "OAuth is not wired up in this development build.",
    });
  };

  if (submitted) {
    return (
      <div className="animate-[fade-up_0.4s_ease] text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">
          You&apos;re all set{firstName.trim() ? `, ${firstName.trim()}` : ""}!
        </h1>
        <p className="mt-2 text-sm text-muted">
          Your account was created in this development build. Next, let&apos;s
          build your profile.
        </p>
        <Link
          href="/onboarding"
          className={cn(buttonVariants({ size: "lg" }), "mt-6 w-full")}
        >
          Continue to onboarding
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-[fade-up_0.4s_ease]">
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Create your account
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          A few details and you&apos;re on your way. Free to join, always.
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        size="lg"
        className="w-full"
        onClick={handleGoogle}
      >
        <GoogleIcon className="h-[18px] w-[18px]" />
        Sign up with Google
      </Button>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs font-medium uppercase tracking-wide text-faint">
          or
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Field label="First name" htmlFor="register-name" required>
          <Input
            id="register-name"
            autoComplete="given-name"
            placeholder="e.g. Alex"
            leadingIcon={<User className="h-4 w-4" />}
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </Field>

        <Field
          label="Email"
          htmlFor="register-email"
          required
          error={emailInvalid ? "Enter a valid email address" : undefined}
        >
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            leadingIcon={<Mail className="h-4 w-4" />}
            value={email}
            invalid={emailInvalid}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>

        <Field
          label="Password"
          htmlFor="register-password"
          required
          hint="Use at least 8 characters."
        >
          <Input
            id="register-password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            leadingIcon={<Lock className="h-4 w-4" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>

        {password.length > 0 && (
          <div className="space-y-1.5">
            <Progress
              value={strength.level / 4}
              tone={strength.level >= 3 ? "success" : "warning"}
            />
            <p className="text-xs text-muted">
              Password strength:{" "}
              <span className="font-semibold text-ink-soft">
                {strength.label}
              </span>
            </p>
          </div>
        )}

        <Field
          label="Date of birth"
          htmlFor="register-dob"
          required
          error={dobError}
          hint={
            dob && !dobError && age !== null
              ? `You'll appear as ${age}.`
              : "You must be 18 or older to join SWAP."
          }
        >
          <Input
            id="register-dob"
            type="date"
            autoComplete="bday"
            value={dob}
            invalid={Boolean(dobError)}
            onChange={(e) => setDob(e.target.value)}
          />
        </Field>

        <Checkbox
          id="register-consent"
          checked={consent}
          onChange={setConsent}
          label="I agree to the Terms and confirm I am 18+."
          className="pt-1"
        />

        <div className="flex items-start gap-2 rounded-xl bg-info-soft px-3.5 py-2.5 text-xs font-medium text-info">
          <ShieldCheck className="mt-px h-4 w-4 shrink-0" />
          SWAP verifies adults during onboarding — a self-declared date of birth
          alone isn&apos;t enough.
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={!canSubmit}>
          Create account
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
