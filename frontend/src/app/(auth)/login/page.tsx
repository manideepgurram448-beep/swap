"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Info, Lock, Mail, Phone } from "lucide-react";
import { Button, Field, Input, useToast } from "@/components/ui";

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

function OtpInput({
  value,
  onChange,
}: {
  value: string[];
  onChange: (next: string[]) => void;
}) {
  const refs = React.useRef<Array<HTMLInputElement | null>>([]);

  const setDigit = (index: number, digit: string) => {
    const next = [...value];
    next[index] = digit;
    onChange(next);
    if (digit && index < value.length - 1) refs.current[index + 1]?.focus();
  };

  return (
    <div className="flex items-center justify-between gap-2">
      {value.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            refs.current[index] = el;
          }}
          value={digit}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          aria-label={`Verification code digit ${index + 1}`}
          onChange={(e) => setDigit(index, e.target.value.replace(/\D/g, "").slice(-1))}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !value[index] && index > 0) {
              refs.current[index - 1]?.focus();
            }
          }}
          className="h-12 w-full rounded-xl border border-border-strong bg-white text-center text-lg font-bold text-ink transition-colors focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/12"
        />
      ))}
    </div>
  );
}

export default function LoginPage() {
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPhone, setShowPhone] = React.useState(false);
  const [phone, setPhone] = React.useState("");
  const [otpSent, setOtpSent] = React.useState(false);
  const [otp, setOtp] = React.useState<string[]>(() => Array(6).fill(""));

  const handleEmailLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast({
        tone: "warning",
        title: "Enter your email and password",
        description: "Both fields are required to sign in.",
      });
      return;
    }
    toast({
      tone: "success",
      title: "Signed in (demo)",
      description: "This is a development build — no real account was created.",
    });
  };

  const handleGoogle = () => {
    toast({
      tone: "info",
      title: "Google sign-in (demo)",
      description: "OAuth is not wired up in this development build.",
    });
  };

  const handleSendOtp = () => {
    if (!phone.trim()) {
      toast({
        tone: "warning",
        title: "Enter your phone number",
        description: "A number is required to receive a code.",
      });
      return;
    }
    setOtpSent(true);
    toast({
      tone: "info",
      title: "Code sent (demo)",
      description: "No real SMS is sent in this development build.",
    });
  };

  const handleVerifyOtp = () => {
    toast({
      tone: "success",
      title: "Phone verified (demo)",
      description: "This is a development build — nothing was saved.",
    });
  };

  const handleForgot = () => {
    toast({
      tone: "info",
      title: "Password reset link sent (demo)",
      description: "Check your inbox — emails are not actually sent here.",
    });
  };

  return (
    <div className="animate-[fade-up_0.4s_ease]">
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Welcome back
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          Log in to keep meeting people on SWAP.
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
        Continue with Google
      </Button>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs font-medium uppercase tracking-wide text-faint">
          or
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleEmailLogin} className="space-y-4" noValidate>
        <Field label="Email" htmlFor="login-email" required>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            leadingIcon={<Mail className="h-4 w-4" />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>

        <Field label="Password" htmlFor="login-password" required>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            leadingIcon={<Lock className="h-4 w-4" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>

        <div className="flex justify-end">
          <Link
            href="/login"
            onClick={(e) => {
              e.preventDefault();
              handleForgot();
            }}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" size="lg" className="w-full">
          Log in
        </Button>
      </form>

      <div className="mt-3">
        <Button
          type="button"
          variant="ghost"
          size="lg"
          className="w-full"
          onClick={() => setShowPhone((v) => !v)}
        >
          <Phone className="h-4 w-4" />
          Continue with phone
        </Button>
      </div>

      {showPhone && (
        <div className="mt-3 space-y-4 rounded-2xl border border-border bg-surface-muted p-4 animate-[fade-up_0.4s_ease]">
          <Field
            label="Phone number"
            htmlFor="login-phone"
            hint="Demo only — no SMS is sent."
          >
            <Input
              id="login-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+1 555 000 1234"
              leadingIcon={<Phone className="h-4 w-4" />}
              value={phone}
              disabled={otpSent}
              onChange={(e) => setPhone(e.target.value)}
            />
          </Field>

          {!otpSent ? (
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleSendOtp}
            >
              Send OTP
            </Button>
          ) : (
            <div className="space-y-3">
              <div>
                <p className="mb-2 text-sm font-semibold text-ink">
                  Enter the 6-digit code
                </p>
                <OtpInput value={otp} onChange={setOtp} />
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Resend code
                </button>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleVerifyOtp}
                  disabled={otp.join("").length !== 6}
                >
                  Verify &amp; continue
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 flex items-start gap-2 rounded-xl bg-info-soft px-3.5 py-2.5 text-xs font-medium text-info">
        <Info className="mt-px h-4 w-4 shrink-0" />
        SWAP accounts are for adults only. By continuing you confirm you are 18 or
        older.
      </p>

      <p className="mt-8 text-center text-sm text-muted">
        New to SWAP?{" "}
        <Link
          href="/register"
          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
        >
          Create your free account
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </p>
    </div>
  );
}
