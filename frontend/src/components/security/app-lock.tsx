"use client";

/* ==================================================================
   SWAP — app lock
   ------------------------------------------------------------------
   A lock screen shown when the app opens. It is unlocked with a face
   scan (webcam frame → backend → Gemini vision) with a hashed backup
   PIN as the fallback so the app is never bricked when the AI is not
   configured.

   ⚠️  Best-effort demo gate — not a certified identity/liveness product.
   ================================================================== */
import * as React from "react";
import { Lock, ScanFace, TriangleAlert } from "lucide-react";
import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  checkPin,
  hasPin,
  isUnlockedThisSession,
  markUnlocked,
  savePin,
} from "@/lib/app-lock";
import { cn } from "@/lib/utils";
import { FaceVerifyError, verifyFaceWithBackend } from "@/services/face";

type Mode = "face" | "pin";
type Status = "idle" | "camera" | "scanning";

/** Wraps the app and overlays the lock screen until it is unlocked. */
export function AppLockGate({ children }: { children: React.ReactNode }) {
  // Start locked (also during SSR) so private content never flashes before
  // the session state can be read on the client. The effect below unlocks
  // immediately when this session is already unlocked.
  const [locked, setLocked] = React.useState(true);

  React.useEffect(() => {
    setLocked(!isUnlockedThisSession());
  }, []);

  return (
    <>
      <div
        aria-hidden={locked || undefined}
        className={cn(locked && "pointer-events-none select-none")}
      >
        {children}
      </div>
      {locked && <AppLock onUnlocked={() => setLocked(false)} />}
    </>
  );
}

function AppLock({ onUnlocked }: { onUnlocked: () => void }) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const streamRef = React.useRef<MediaStream | null>(null);

  const [mode, setMode] = React.useState<Mode>("face");
  const [status, setStatus] = React.useState<Status>("idle");
  const [message, setMessage] = React.useState<string | null>(null);
  const [pin, setPin] = React.useState("");
  const [pinExists, setPinExists] = React.useState(false);
  const [busy, setBusy] = React.useState(false);

  const stopCamera = React.useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  // Freeze background scrolling, read PIN state, and always release the
  // camera when the lock screen goes away.
  React.useEffect(() => {
    setPinExists(hasPin());
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      stopCamera();
    };
  }, [stopCamera]);

  const finish = React.useCallback(() => {
    stopCamera();
    markUnlocked();
    onUnlocked();
  }, [onUnlocked, stopCamera]);

  const startCamera = React.useCallback(async () => {
    if (streamRef.current) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("This browser can't access the camera.");
    }
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 640 },
        height: { ideal: 480 },
      },
      audio: false,
    });
    streamRef.current = stream;
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
      await videoRef.current.play().catch(() => undefined);
    }
  }, []);

  const scanFace = React.useCallback(async () => {
    if (busy) return;
    setBusy(true);
    setMessage(null);
    try {
      setStatus("camera");
      await startCamera();
      // Let the sensor expose a usable frame before capturing.
      await new Promise((resolve) => setTimeout(resolve, 500));

      const video = videoRef.current;
      if (!video || video.videoWidth === 0) {
        throw new Error("The camera is still starting — please try again.");
      }

      setStatus("scanning");
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not read the camera frame.");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.7);

      const verdict = await verifyFaceWithBackend(dataUrl);
      if (verdict.verified) {
        finish();
        return;
      }
      setStatus("idle");
      setMessage(
        verdict.reason ||
          "We couldn't confirm a live face. Try again in good light.",
      );
    } catch (err) {
      setStatus("idle");
      setMessage(
        err instanceof FaceVerifyError || err instanceof Error
          ? err.message
          : "Face unlock failed. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }, [busy, finish, startCamera]);

  const submitPin = React.useCallback(async () => {
    if (pin.length < 4) {
      setMessage("Enter at least 4 digits.");
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      if (pinExists) {
        if (!(await checkPin(pin))) {
          setPin("");
          setMessage("Incorrect PIN. Try again.");
          return;
        }
      } else {
        await savePin(pin);
        setPinExists(true);
      }
      finish();
    } catch {
      setMessage("Couldn't verify the PIN on this device.");
    } finally {
      setBusy(false);
    }
  }, [finish, pin, pinExists]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SWAP is locked"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-background/85 p-6 backdrop-blur-xl"
    >
      <div className="w-full max-w-sm animate-scale-in">
        <div className="flex justify-center">
          <div className="pointer-events-none">
            <Logo />
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-border-strong bg-surface p-6 text-center shadow-[var(--shadow-raised)]">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
            <Lock className="h-7 w-7" aria-hidden />
          </span>

          <h1 className="mt-4 font-display text-2xl font-extrabold text-ink">
            App locked
          </h1>
          <p className="mt-1 text-sm text-muted">
            Unlock with your face to keep your matches and chats private.
          </p>

          {mode === "face" ? (
            <div className="mt-5 space-y-3">
              <div
                className={cn(
                  "relative mx-auto aspect-[4/5] w-40 overflow-hidden rounded-2xl bg-ink",
                  status === "idle" && "hidden",
                )}
              >
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className="h-full w-full scale-x-[-1] object-cover"
                />
                {status === "scanning" && (
                  <span className="absolute inset-x-0 top-0 h-1 animate-pulse-soft bg-primary" />
                )}
              </div>

              <Button
                type="button"
                className="w-full"
                onClick={() => void scanFace()}
                disabled={busy}
              >
                <ScanFace className="h-4 w-4" aria-hidden />
                {status === "scanning"
                  ? "Checking your face…"
                  : status === "camera"
                    ? "Starting camera…"
                    : "Unlock with face"}
              </Button>

              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  setStatus("idle");
                  setMessage(null);
                  setPin("");
                  setMode("pin");
                }}
                className="text-sm font-semibold text-primary hover:underline"
              >
                {pinExists ? "Use PIN instead" : "Set a backup PIN"}
              </button>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              <p className="text-sm font-medium text-ink-soft">
                {pinExists
                  ? "Enter your backup PIN"
                  : "Choose a 4–6 digit backup PIN"}
              </p>
              <Input
                type="password"
                inputMode="numeric"
                autoComplete="off"
                value={pin}
                maxLength={6}
                onChange={(event) =>
                  setPin(event.target.value.replace(/\D/g, "").slice(0, 6))
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") void submitPin();
                }}
                placeholder="••••"
                aria-label="App-lock PIN"
                className="text-center text-lg tracking-[0.5em]"
              />
              <Button
                type="button"
                className="w-full"
                onClick={() => void submitPin()}
                disabled={busy || pin.length < 4}
              >
                {pinExists ? "Unlock" : "Save PIN & unlock"}
              </Button>
              <button
                type="button"
                onClick={() => {
                  setMode("face");
                  setPin("");
                  setMessage(null);
                }}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Back to face unlock
              </button>
            </div>
          )}

          {message && (
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-danger-soft px-3 py-2 text-left text-xs font-medium text-danger">
              <TriangleAlert className="mt-px h-4 w-4 shrink-0" aria-hidden />
              <span>{message}</span>
            </p>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-muted">
          Best-effort demo check — not a certified identity or liveness product.
        </p>
      </div>
    </div>
  );
}
