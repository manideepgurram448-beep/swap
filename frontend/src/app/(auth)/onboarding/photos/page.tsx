"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlus, Info, Star, Trash2 } from "lucide-react";
import { Badge, Button, Modal, useToast } from "@/components/ui";
import type { ProfilePhoto } from "@/types";

const MAX_PHOTOS = 6;
const MIN_PHOTOS = 2;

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

const TIPS = [
  "A clear, recent close-up of your face",
  "No group photos — you should be the only person",
  "No photos of minors",
];

export default function OnboardingPhotosPage() {
  const { toast } = useToast();
  const [photos, setPhotos] = React.useState<ProfilePhoto[]>([]);
  const [modalOpen, setModalOpen] = React.useState(false);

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
    setModalOpen(false);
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

  const handleSave = () => {
    toast({
      tone: "success",
      title: "Photos saved (demo)",
      description: "This is a development build — nothing was uploaded.",
    });
  };

  return (
    <div className="animate-[fade-up_0.4s_ease]">
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-xl font-extrabold tracking-tight text-ink">
            Photo upload
          </h1>
          <Badge tone={photos.length >= MIN_PHOTOS ? "success" : "neutral"}>
            {photos.length} of {MAX_PHOTOS}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-muted">
          Choose photos that show you clearly. Your first photo is your main
          profile photo.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          disabled={photos.length >= MAX_PHOTOS}
          className="flex aspect-3/4 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border-strong bg-surface-muted text-muted transition-colors hover:border-primary/40 hover:text-primary disabled:pointer-events-none disabled:opacity-50"
        >
          <ImagePlus className="h-6 w-6" />
          <span className="text-xs font-semibold">Add photo</span>
        </button>

        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="group relative aspect-3/4 overflow-hidden rounded-2xl border border-border"
          >
            <Image
              src={photo.url}
              alt={`Profile photo ${index + 1}`}
              fill
              sizes="220px"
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
                aria-label={`Delete photo ${index + 1}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-muted shadow-[var(--shadow-card)] transition-transform hover:text-danger active:scale-95"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 flex items-start gap-2 text-xs text-muted">
        <Info className="mt-px h-4 w-4 shrink-0" />
        Drag and drop photos here, or tap &quot;Add photo&quot; to pick a sample.
        Drag-to-reorder isn&apos;t available in this demo.
      </p>

      <div className="mt-6 rounded-2xl border border-border bg-surface-muted p-4">
        <p className="flex items-center gap-2 text-sm font-bold text-ink">
          <Info className="h-4 w-4 text-primary" />
          Photo tips
        </p>
        <ul className="mt-2 space-y-1.5">
          {TIPS.map((tip) => (
            <li key={tip} className="flex items-start gap-2 text-xs text-muted">
              <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      <Button
        type="button"
        size="lg"
        className="mt-6 w-full"
        onClick={handleSave}
        disabled={photos.length === 0}
      >
        Save photos
      </Button>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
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
            All sample photos have been added. Delete one to add it again.
          </p>
        )}
      </Modal>
    </div>
  );
}
