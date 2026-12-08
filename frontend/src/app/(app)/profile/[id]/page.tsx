import Link from "next/link";
import { UserX } from "lucide-react";
import { TopBar } from "@/components/layout/top-bar";
import { EmptyState, buttonVariants } from "@/components/ui";
import { api } from "@/services/api";
import { ProfileView } from "./profile-view";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = await api.getProfileById(id);

  if (!profile) {
    return (
      <>
        <TopBar title="Profile" />
        <div className="px-4 py-10 sm:px-6">
          <EmptyState
            icon={<UserX className="h-6 w-6" />}
            title="Profile not found"
            description="This profile may have been removed or is no longer available."
            action={
              <Link href="/discover" className={buttonVariants({ variant: "primary" })}>
                Back to Discover
              </Link>
            }
          />
        </div>
      </>
    );
  }

  return (
    <>
      <TopBar title={profile.firstName} subtitle={profile.distanceLabel} />
      <ProfileView profile={profile} />
    </>
  );
}
