import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import { AcceptInvitationForm } from "./accept-invitation-form";

export default async function AcceptInvitationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect(`/login?next=${encodeURIComponent(`/accept-invitation/${id}`)}`);
  }

  return <AcceptInvitationForm invitationId={id} email={session.user.email} />;
}
