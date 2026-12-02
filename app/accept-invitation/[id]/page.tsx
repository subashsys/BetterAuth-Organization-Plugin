"use client";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/button";
import { authClient } from "@/app/lib/auth-client";

export default function AcceptInvitationPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  async function accept() {
    const { data, error } = await authClient.organization.acceptInvitation({
      invitationId: id,
    });
    if (error) return alert(error.message);
    if (data?.invitation.organizationId) {
      await authClient.organization.setActive({
        organizationId: data.invitation.organizationId,
      });
    }
    router.push("/dashboard");
  }

  return (
    <main className="mx-auto w-full max-w-sm mt-16 px-4 space-y-4">
      <h1 className="text-xl font-semibold">Youve been invited</h1>
      <Button onClick={accept}>Accept invitation</Button>
    </main>
  );
}