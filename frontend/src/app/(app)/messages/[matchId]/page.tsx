import { ChatThread } from "@/components/chat/chat-thread";

export default async function Page({
  params,
}: {
  params: Promise<{ matchId: string }>;
}) {
  const { matchId } = await params;
  return <ChatThread matchId={matchId} />;
}
