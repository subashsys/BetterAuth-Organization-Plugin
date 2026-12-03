"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/button";
import { authClient } from "@/app/lib/auth-client";

export function AcceptInvitationForm({
  invitationId,
  email,
}: {
  invitationId: string;
  email: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function accept() {
    setError("");
    setPending(true);

    const { data, error } = await authClient.organization.acceptInvitation({
      invitationId,
    });

    setPending(false);

    if (error) {
      const notRecipient =
        error.code === "YOU_ARE_NOT_THE_RECIPIENT_OF_THE_INVITATION" ||
        /recipient/i.test(error.message ?? "");

      setError(
        notRecipient
          ? "This invitation was sent to a different email address. Sign in with that email to accept it."
          : (error.message ?? "Could not accept the invitation.")
      );
      return;
    }

    const organizationId = data?.invitation?.organizationId;
    router.push(organizationId ? `/org/${organizationId}` : "/dashboard");
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <div className="max-w-sm mx-auto mt-16 space-y-4">
        <h1 className="text-xl font-semibold">You&apos;ve been invited</h1>
        <p className="text-sm text-gray-500">Logged in as {email}</p>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <Button type="button" onClick={accept} disabled={pending}>
          {pending ? "Accepting..." : "Accept invitation"}
        </Button>
      </div>
    </main>
  );
}
