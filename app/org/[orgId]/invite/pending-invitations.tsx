"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/button";
import { authClient } from "@/app/lib/auth-client";

type PendingInvitation = {
  id: string;
  email: string;
  role: string;
};

function CancelInvitationButton({ invitationId }: { invitationId: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function cancel() {
    setPending(true);
    setError("");

    const { error } = await authClient.organization.cancelInvitation({
      invitationId,
    });

    setPending(false);

    if (error) {
      setError(error.message ?? "Could not cancel the invitation.");
      return;
    }

    router.refresh();
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <Button
        type="button"
        variant="secondary"
        onClick={cancel}
        disabled={pending}
      >
        {pending ? "Cancelling..." : "Cancel"}
      </Button>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

export function PendingInvitations({
  invitations,
}: {
  invitations: PendingInvitation[];
}) {
  if (invitations.length === 0) {
    return <p className="text-sm text-gray-500">No pending invitations.</p>;
  }

  return (
    <ul>
      {invitations.map((invitation) => (
        <li
          key={invitation.id}
          className="flex items-start justify-between gap-4 border-b border-gray-200 py-4"
        >
          <div className="space-y-1">
            <p className="text-sm">{invitation.email}</p>
            <p className="text-xs text-gray-500">Role: {invitation.role}</p>
          </div>
          <CancelInvitationButton invitationId={invitation.id} />
        </li>
      ))}
    </ul>
  );
}
