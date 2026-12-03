"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/button";
import { authClient } from "@/app/lib/auth-client";

export type PendingInvitation = {
  id: string;
  organizationName: string;
  role: string;
};

export function InvitationList({
  invitations,
}: {
  invitations: PendingInvitation[];
}) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  if (invitations.length === 0) {
    return <p className="text-sm text-gray-500">No pending invitations.</p>;
  }

  async function respond(
    invitationId: string,
    action: "accept" | "decline"
  ) {
    setPendingId(invitationId);
    setError("");

    const result =
      action === "accept"
        ? await authClient.organization.acceptInvitation({ invitationId })
        : await authClient.organization.rejectInvitation({ invitationId });

    setPendingId(null);

    if (result.error) {
      setError(result.error.message ?? "Could not update the invitation.");
      return;
    }

    router.refresh();
  }

  return (
    <div className="space-y-3">
      <ul>
        {invitations.map((invitation) => (
          <li
            key={invitation.id}
            className="flex items-start justify-between gap-4 border-b border-gray-200 py-4"
          >
            <div className="space-y-1">
              <p className="text-sm">{invitation.organizationName}</p>
              <p className="text-xs text-gray-500">Role: {invitation.role}</p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                type="button"
                onClick={() => respond(invitation.id, "accept")}
                disabled={pendingId === invitation.id}
              >
                {pendingId === invitation.id ? "Working..." : "Accept"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => respond(invitation.id, "decline")}
                disabled={pendingId === invitation.id}
              >
                Decline
              </Button>
            </div>
          </li>
        ))}
      </ul>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
