"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  ImagePlus,
  Info,
  ScanFace,
  ShieldCheck,
  Star,
  Trash2,
  User,
} from "lucide-react";
import {
  Badge,
  Button,
  buttonVariants,
  DualRangeSlider,
  Field,
  Input,
  Modal,
  ProgressSteps,
  RangeSlider,
  SelectableChip,
  Textarea,
  useToast,
} from "@/components/ui";
import {
  GENDERS,
  INTERESTS,
  ONBOARDING_STEPS,
  RELATIONSHIP_GOALS,
} from "@/lib/constants";
import { ageFromDob, cn } from "@/lib/utils";
import type {
  Gender,
  ProfilePhoto,
  RelationshipGoal,
  VerificationStatus,
} from "@/types";

const MAX_PHOTOS = 6;
const MIN_PHOTOS = 2;
const MIN_INTERESTS = 3;
const BIO_MAX = 300;

const SAMPLE_PROMPTS = [
  "natural candid portrait of a smiling young adult, outdoor golden hour light, lifestyle photography",
  "candid lifestyle portrait of a young adult laughing in a sunlit cafe, natural light, shallow depth of field",
  "portrait of a young adult hiking on a scenic trail, warm afternoon light, lifestyle photography",
  "natural beach portrait of a smiling young adult at sunset, candid lifestyle photography",
];

function samplePhotoUrl(prompt: string) {
  return `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt,
  )}&image_size=portrait_4_3`;
}

const SAMPLE_PHOTOS = SAMPLE_PROMPTS.map((prompt, index) => ({
  id: `sample-${index}`,
  url: samplePhotoUrl(prompt),
}));

const VERIFY_OPTIONS: {
  value: "id" | "selfie";
  title: string;
  body: string;
  icon: LucideIcon;
}[] = [
  {
    value: "id",
    title: "Government ID",
    body: "Upload a passport, driver's licence or national ID.",
    icon: CreditCard,
  },
  {
    value: "selfie",
    title: "Selfie verification",
    body: "Take a short selfie to match your profile photos.",
    icon: ScanFace,
  },
];

export default function OnboardingPage() {
  const { toast } = useToast();
  const [step, setStep] = React.useState(0);
  const [finished, setFinished] = React.useState(false);

  // Step 1 — About you
  const [firstName, setFirstName] = React.useState("");
  const [dob, setDob] = React.useState("");
  const [gender, setGender] = React.useState<Gender | null>(null);

  // Step 2 — Your photos
  const [photos, setPhotos] = React.useState<ProfilePhoto[]>([]);
  const [photoModalOpen, setPhotoModalOpen] = React.useState(false);

  // Step 3 — Your story
  const [bio, setBio] = React.useState("");
  const [interests, setInterests] = React.useState<string[]>([]);

  // Step 4 — Your preferences
  const [prefGenders, setPrefGenders] = React.useState<Gender[]>([]);
  const [ageMin, setAgeMin] = React.useState(24);
  const [ageMax, setAgeMax] = React.useState(34);
  const [maxDistance, setMaxDistance] = React.useState(25);
  const [goals, setGoals] = React.useState<RelationshipGoal[]>([]);

  // Step 5 — Age assurance
  const [verifyMethod, setVerifyMethod] = React.useState<"id" | "selfie" | null>(
    null,
  );
  const [verification, setVerification] =
    React.useState<VerificationStatus>("unverified");

  const age = dob ? ageFromDob(dob) : null;
  const ageNum = age ?? 0;

  let dobError: string | undefined;
  if (dob) {
    if (!Number.isFinite(ageNum)) dobError = "Enter a valid date of birth";
    else if (ageNum < 18) dobError = "You must be 18 or older to use SWAP";
    else if (ageNum > 120) dobError = "Enter a valid date of birth";
  }

  const stepValid = [
    firstName.trim().length > 0 && dob !== "" && !dobError && gender !== null,
    photos.length >= MIN_PHOTOS,
    interests.length >= MIN_INTERESTS,
    prefGenders.length >= 1,
    verifyMethod !== null,
  ][step];

  const availableSamples = SAMPLE_PHOTOS.filter(
    (sample) => !photos.some((photo) => photo.url === sample.url),
  );

  const addPhoto = (url: string) => {
    setPhotos((prev) => {
      if (prev.length >= MAX_PHOTOS) return prev;
      return [
        ...prev,
        {
          id: `photo-${Date.now()}-${prev.length}`,
          url,
          isPrimary: prev.length === 0,
          position: prev.length,
          moderationStatus: "approved",
        },
      ];
    });
    setPhotoModalOpen(false);
  };

  const setPrimary = (id: string) =>
    setPhotos((prev) => prev.map((p) => ({ ...p, isPrimary: p.id === id })));

  const removePhoto = (id: string) =>
    setPhotos((prev) => {
      const next = prev
        .filter((p) => p.id !== id)
        .map((p, index) => ({ ...p, position: index }));
      if (next.length > 0 && !next.some((p) => p.isPrimary)) {
        next[0] = { ...next[0], isPrimary: true };
      }
      return next;
    });

  const toggleInterest = (id: string) =>
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const togglePrefGender = (value: Gender) =>
    setPrefGenders((prev) =>
      prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value],
    );

  const toggleGoal = (value: RelationshipGoal) =>
    setGoals((prev) =>
      prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value],
    );

  const goNext = () =>
    setStep((s) => Math.min(s + 1, ONBOARDING_STEPS.length - 1));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const saveExit = () =>
    toast({
      tone: "info",
      title: "Progress saved (demo)",
      description: "You can pick up where you left off.",
    });

  const startVerification = () => {
    if (!verifyMethod) return;
    setVerification("pending");
    toast({
      tone: "info",
      title: "Verification started (demo)",
      description: "No documents are uploaded in this development build.",
    });
  };

  const finish = () => {
    toast({
      tone: "success",
      title: "Profile created — welcome to SWAP",
      description: "This is a demo build — nothing was saved to a server.",
    });
    setFinished(true);
  };

  if (finished) {
    return (
      <div className="animate-[fade-up_0.4s_ease] text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success">
          <BadgeCheck className="h-8 w-8" />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">
          Profile created
        </h1>
        <p className="mt-2 text-sm text-muted">
          Welcome to SWAP{firstName.trim() ? `, ${firstName.trim()}` : ""}. This is
          a development build — nothing was saved to a server.
        </p>
        <Link
          href="/discover"
          className={cn(buttonVariants({ size: "lg" }), "mt-6 w-full")}
        >
          Start discovering
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-[fade-up_0.4s_ease]">
      {/* ------------------------------ Header ------------------------------ */}
      <div className="mb-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">
            {`Step ${step + 1} of ${ONBOARDING_STEPS.length}`}
          </p>
          <Button type="button" variant="ghost" size="sm" onClick={saveExit}>
            Save and exit
          </Button>
        </div>
        <ProgressSteps
          steps={ONBOARDING_STEPS.map((s) => ({ id: s.id, title: s.title }))}
          current={step}
        />
      </div>

      <div className="mb-5">
        <h1 className="text-xl font-extrabold tracking-tight text-ink">
          {ONBOARDING_STEPS[step].title}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {ONBOARDING_STEPS[step].description}
        </p>
      </div>

      <div key={step} className="animate-[fade-up_0.4s_ease]">
        {/* --------------------------- Step 1 — Basic -------------------------- */}
        {step === 0 && (
          <div className="space-y-5">
            <Field label="First name" htmlFor="ob-name" required>
              <Input
                id="ob-name"
                autoComplete="given-name"
                placeholder="e.g. Alex"
                leadingIcon={<User className="h-4 w-4" />}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </Field>

            <Field
              label="Date of birth"
              htmlFor="ob-dob"
              required
              error={dobError}
              hint={
                dob && !dobError && age !== null
                  ? `You'll appear as ${age}.`
                  : "Adults 18+ only."
              }
            >
              <Input
                id="ob-dob"
                type="date"
                autoComplete="bday"
                value={dob}
                invalid={Boolean(dobError)}
                onChange={(e) => setDob(e.target.value)}
              />
            </Field>

            <div>
              <p className="mb-2 text-sm font-semibold text-ink">Gender</p>
              <div className="flex flex-wrap gap-2">
                {GENDERS.map((g) => (
                  <SelectableChip
                    key={g.value}
                    label={g.label}
                    selected={gender === g.value}
                    onClick={() => setGender(g.value)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --------------------------- Step 2 — Photos ------------------------- */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink">
                {photos.length} of {MAX_PHOTOS} photos
              </p>
              <Badge tone={photos.length >= MIN_PHOTOS ? "success" : "warning"}>
                {photos.length >= MIN_PHOTOS
                  ? "Ready"
                  : `Add ${MIN_PHOTOS - photos.length} more`}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.map((photo, index) => (
                <div
                  key={photo.id}
                  className="group relative aspect-3/4 overflow-hidden rounded-2xl border border-border"
                >
                  <Image
                    src={photo.url}
                    alt={`Profile photo ${index + 1}`}
                    fill
                    sizes="200px"
                    className="object-cover"
                    unoptimized
                  />
                  {photo.isPrimary && (
                    <span className="absolute left-2 top-2">
                      <Badge tone="primary">Main</Badge>
                    </span>
                  )}
                  <div className="absolute inset-x-2 bottom-2 flex items-center gap-2">
                    {!photo.isPrimary && (
                      <button
                        type="button"
                        onClick={() => setPrimary(photo.id)}
                        aria-label={`Set photo ${index + 1} as main`}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary shadow-[var(--shadow-card)] transition-transform active:scale-95"
                      >
                        <Star className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removePhoto(photo.id)}
                      aria-label={`Remove photo ${index + 1}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-muted shadow-[var(--shadow-card)] transition-transform hover:text-danger active:scale-95"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}

              {photos.length < MAX_PHOTOS && (
                <button
                  type="button"
                  onClick={() => setPhotoModalOpen(true)}
                  className="flex aspect-3/4 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border-strong bg-surface-muted text-muted transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <ImagePlus className="h-6 w-6" />
                  <span className="text-xs font-semibold">Add photo</span>
                </button>
              )}
            </div>

            <p className="flex items-start gap-2 text-xs text-muted">
              <Info className="mt-px h-4 w-4 shrink-0" />
              Add at least {MIN_PHOTOS} photos to continue. Your first photo is
              your main profile photo.
            </p>
          </div>
        )}

        {/* --------------------------- Step 3 — Story -------------------------- */}
        {step === 2 && (
          <div className="space-y-5">
            <Field
              label="Bio"
              htmlFor="ob-bio"
              hint={`${bio.length}/${BIO_MAX} characters`}
            >
              <Textarea
                id="ob-bio"
                maxLength={BIO_MAX}
                placeholder="Share a little about who you are and what you're into…"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </Field>

            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-ink">Interests</p>
                <span
                  className={cn(
                    "text-xs font-semibold",
                    interests.length >= MIN_INTERESTS
                      ? "text-success"
                      : "text-muted",
                  )}
                >
                  {interests.length} selected · min {MIN_INTERESTS}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((interest) => (
                  <SelectableChip
                    key={interest.id}
                    label={interest.label}
                    emoji={interest.emoji}
                    selected={interests.includes(interest.id)}
                    onClick={() => toggleInterest(interest.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ------------------------ Step 4 — Preferences ----------------------- */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <p className="mb-2 text-sm font-semibold text-ink">Show me</p>
              <div className="flex flex-wrap gap-2">
                {GENDERS.map((g) => (
                  <SelectableChip
                    key={g.value}
                    label={g.label}
                    selected={prefGenders.includes(g.value)}
                    onClick={() => togglePrefGender(g.value)}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-ink">Age range</p>
              <DualRangeSlider
                min={18}
                max={60}
                valueMin={ageMin}
                valueMax={ageMax}
                onChange={({ min, max }) => {
                  setAgeMin(min);
                  setAgeMax(max);
                }}
                formatValue={(lo, hi) => `${lo} – ${hi} years`}
              />
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-ink">Maximum distance</p>
              <RangeSlider
                min={1}
                max={100}
                value={maxDistance}
                onChange={setMaxDistance}
                formatValue={(v) => `Within ${v} km`}
              />
              <p className="text-xs text-muted">
                We only ever show an approximate area — never your exact location.
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-ink">Looking for</p>
              <div className="flex flex-wrap gap-2">
                {RELATIONSHIP_GOALS.map((goal) => (
                  <SelectableChip
                    key={goal.value}
                    label={goal.label}
                    selected={goals.includes(goal.value)}
                    onClick={() => toggleGoal(goal.value)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ------------------------ Step 5 — Age assurance --------------------- */}
        {step === 4 && (
          <div className="space-y-5">
            <div className="flex items-start gap-3 rounded-2xl bg-secondary p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-ink-soft">
                A self-declared date of birth isn&apos;t enough on its own. To keep
                SWAP adults-only, we ask you to complete a one-time age assurance
                check.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {VERIFY_OPTIONS.map((option) => {
                const active = verifyMethod === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setVerifyMethod(option.value)}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition-all",
                      active
                        ? "border-primary bg-secondary"
                        : "border-border-strong bg-white hover:border-primary/40",
                    )}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow-[var(--shadow-card)]">
                      <option.icon className="h-5 w-5" />
                    </span>
                    <p className="mt-3 text-sm font-bold text-ink">
                      {option.title}
                    </p>
                    <p className="mt-1 text-xs text-muted">{option.body}</p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={startVerification}
                disabled={!verifyMethod || verification === "pending"}
              >
                Start verification
              </Button>
              {verification === "pending" && (
                <Badge tone="warning">Verification pending</Badge>
              )}
              {verification === "verified" && (
                <Badge tone="success">Verified</Badge>
              )}
            </div>

            {verification === "pending" && (
              <p className="text-xs text-muted">
                In this demo your verification is simulated — no documents are
                uploaded or stored.
              </p>
            )}
          </div>
        )}
      </div>

      {/* ------------------------------ Footer ------------------------------ */}
      <div className="mt-8 flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={goBack}
          disabled={step === 0}
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>

        {step < ONBOARDING_STEPS.length - 1 ? (
          <Button
            type="button"
            className="flex-1"
            onClick={goNext}
            disabled={!stepValid}
          >
            Continue
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            type="button"
            className="flex-1"
            onClick={finish}
            disabled={!stepValid}
          >
            Finish
            <BadgeCheck className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* --------------------------- Photo picker --------------------------- */}
      <Modal
        open={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        title="Add a photo"
        description="Pick a sample photo for this demo."
      >
        {availableSamples.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {availableSamples.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => addPhoto(sample.url)}
                className="relative aspect-3/4 overflow-hidden rounded-2xl border border-border transition-transform active:scale-[0.98]"
              >
                <Image
                  src={sample.url}
                  alt="Sample profile photo"
                  fill
                  sizes="220px"
                  className="object-cover"
                  unoptimized
                />
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">
            All sample photos have been added. Remove one to add it again.
          </p>
        )}
      </Modal>
    </div>
  );
}
