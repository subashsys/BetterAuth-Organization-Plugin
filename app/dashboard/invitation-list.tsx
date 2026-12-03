"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Mail, X } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Badge, roleBadgeVariant } from "@/app/components/ui/badge";
import { EmptyState } from "@/app/components/ui/empty-state";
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
    return (
      <EmptyState
        icon={<Mail className="size-5" aria-hidden="true" />}
        title="No pending invitations"
        description="Invitations sent to you will show up here."
      />
    );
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
      <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white shadow-sm">
        {invitations.map((invitation) => (
          <li
            key={invitation.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                <Mail className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-900">
                  {invitation.organizationName}
                </p>
                <Badge
                  variant={roleBadgeVariant(invitation.role)}
                  className="mt-1"
                >
                  {invitation.role}
                </Badge>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button
                type="button"
                onClick={() => respond(invitation.id, "accept")}
                disabled={pendingId === invitation.id}
              >
                <Check className="size-4" aria-hidden="true" />
                {pendingId === invitation.id ? "Working..." : "Accept"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => respond(invitation.id, "decline")}
                disabled={pendingId === invitation.id}
              >
                <X className="size-4" aria-hidden="true" />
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
