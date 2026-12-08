"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { BadgeCheck, ImagePlus, Star, Trash2 } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import {
  Badge,
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  Input,
  PageLoader,
  Select,
  SelectableChip,
  Textarea,
  useToast,
} from "@/components/ui";
import { api } from "@/services/api";
import {
  GENDERS,
  INTERESTS,
  LIFESTYLE_TAGS,
  RELATIONSHIP_GOALS,
} from "@/lib/constants";
import type {
  Gender,
  LifestyleTag,
  ProfilePhoto,
  RelationshipGoal,
} from "@/types";

const BIO_MAX = 300;
const MAX_INTERESTS = 8;

export default function EditProfilePage() {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(true);

  const [firstName, setFirstName] = React.useState("");
  const [bio, setBio] = React.useState("");
  const [gender, setGender] = React.useState<Gender>("woman");
  const [dateOfBirth, setDateOfBirth] = React.useState("");
  const [relationshipGoal, setRelationshipGoal] =
    React.useState<RelationshipGoal>("long_term");
  const [lifestyle, setLifestyle] = React.useState<LifestyleTag[]>([]);
  const [interests, setInterests] = React.useState<string[]>([]);
  const [location, setLocation] = React.useState("");
  const [photos, setPhotos] = React.useState<ProfilePhoto[]>([]);

  React.useEffect(() => {
    let active = true;
    api.getMyProfile().then((profile) => {
      if (!active) return;
      setFirstName(profile.firstName);
      setBio(profile.bio);
      setGender(profile.gender);
      setDateOfBirth(profile.dateOfBirth);
      setRelationshipGoal(profile.relationshipGoal);
      setLifestyle(profile.lifestyle);
      setInterests(profile.interests.map((interest) => interest.id));
      setLocation(profile.city);
      setPhotos(profile.photos);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleLifestyle = (value: LifestyleTag) => {
    setLifestyle((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const toggleInterest = (id: string) => {
    setInterests((prev) => {
      if (prev.includes(id)) return prev.filter((v) => v !== id);
      if (prev.length >= MAX_INTERESTS) return prev;
      return [...prev, id];
    });
  };

  const setMainPhoto = (id: string) => {
    setPhotos((prev) => prev.map((photo) => ({ ...photo, isPrimary: photo.id === id })));
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((photo) => photo.id !== id));
  };

  const handleSave = () => {
    toast({
      tone: "success",
      title: "Profile updated",
      description: "Your changes have been saved.",
    });
  };

  return (
    <>
      <TopBar title="Edit profile" subtitle="Keep your profile up to date" />

      {loading ? (
        <PageLoader label="Loading your profile…" />
      ) : (
        <>
          <div className="space-y-6 px-4 py-6 pb-28 sm:px-6">
            {/* Basics */}
            <Card>
              <CardHeader>
                <CardTitle>Basics</CardTitle>
                <CardDescription>How you appear across SWAP.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <Field label="First name" htmlFor="first-name" required>
                  <Input
                    id="first-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Your first name"
                  />
                </Field>

                <Field
                  label="Date of birth"
                  htmlFor="date-of-birth"
                  hint="Your age is verified. Changing your date of birth would require re-verification."
                >
                  <div className="flex items-center gap-2">
                    <Input
                      id="date-of-birth"
                      type="date"
                      value={dateOfBirth}
                      readOnly
                      className="max-w-[220px]"
                    />
                    <Badge tone="verified">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Verified
                    </Badge>
                  </div>
                </Field>

                <div className="space-y-2">
                  <p className="text-sm font-semibold text-ink">Gender</p>
                  <div className="flex flex-wrap gap-2">
                    {GENDERS.map((option) => (
                      <SelectableChip
                        key={option.value}
                        label={option.label}
                        selected={gender === option.value}
                        onClick={() => setGender(option.value)}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* About me */}
            <Card>
              <CardHeader>
                <CardTitle>About me</CardTitle>
                <CardDescription>
                  A short bio helps people start a conversation.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Textarea
                  aria-label="Bio"
                  value={bio}
                  maxLength={BIO_MAX}
                  onChange={(e) => setBio(e.target.value.slice(0, BIO_MAX))}
                  placeholder="Tell people a little about yourself…"
                />
                <p className="text-right text-xs text-muted">
                  {bio.length}/{BIO_MAX}
                </p>
              </CardContent>
            </Card>

            {/* Looking for */}
            <Card>
              <CardHeader>
                <CardTitle>Looking for</CardTitle>
              </CardHeader>
              <CardContent>
                <Field label="Relationship goal" htmlFor="relationship-goal">
                  <Select
                    id="relationship-goal"
                    value={relationshipGoal}
                    onChange={(e) =>
                      setRelationshipGoal(e.target.value as RelationshipGoal)
                    }
                  >
                    {RELATIONSHIP_GOALS.map((goal) => (
                      <option key={goal.value} value={goal.value}>
                        {goal.label}
                      </option>
                    ))}
                  </Select>
                </Field>
              </CardContent>
            </Card>

            {/* Lifestyle */}
            <Card>
              <CardHeader>
                <CardTitle>Lifestyle</CardTitle>
                <CardDescription>
                  Select everything that sounds like you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {LIFESTYLE_TAGS.map((tag) => (
                    <SelectableChip
                      key={tag.value}
                      label={tag.label}
                      emoji={tag.emoji}
                      selected={lifestyle.includes(tag.value)}
                      onClick={() => toggleLifestyle(tag.value)}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Interests */}
            <Card>
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Interests</CardTitle>
                <span className="text-xs font-semibold text-muted">
                  {interests.length}/{MAX_INTERESTS}
                </span>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm text-muted">
                  Pick up to {MAX_INTERESTS} interests.
                </p>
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
              </CardContent>
            </Card>

            {/* Location */}
            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent>
                <Field
                  label="Approximate location"
                  htmlFor="location"
                  hint="Approximate area only — your exact address is never shown."
                >
                  <Input id="location" value={location} disabled />
                </Field>
              </CardContent>
            </Card>

            {/* Photos */}
            <Card>
              <CardHeader>
                <CardTitle>Photos</CardTitle>
                <CardDescription>Your first photo is your main photo.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {photos.map((photo) => (
                    <div key={photo.id} className="space-y-2">
                      <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-secondary">
                        <Image
                          src={photo.url}
                          alt="Profile photo"
                          fill
                          sizes="200px"
                          className="object-cover"
                          unoptimized
                        />
                        {photo.isPrimary && (
                          <Badge tone="primary" className="absolute left-2 top-2">
                            <Star className="h-3 w-3" />
                            Main
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={photo.isPrimary}
                          onClick={() => setMainPhoto(photo.id)}
                          className="flex-1"
                        >
                          Set as main
                        </Button>
                        <Button
                          size="icon-sm"
                          variant="ghost"
                          aria-label="Remove photo"
                          onClick={() => removePhoto(photo.id)}
                          className="text-danger hover:bg-danger-soft hover:text-danger"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    aria-label="Add photo"
                    className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-surface-muted/60 text-muted transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <ImagePlus className="h-6 w-6" />
                    <span className="text-xs font-semibold">Add photo</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sticky footer */}
          <div className="sticky bottom-20 z-10 border-t border-border bg-white/90 px-4 py-3 backdrop-blur lg:bottom-0 sm:px-6">
            <div className="flex items-center justify-end gap-3">
              <Link href="/profile" className={buttonVariants({ variant: "ghost" })}>
                Cancel
              </Link>
              <Button onClick={handleSave}>Save changes</Button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
