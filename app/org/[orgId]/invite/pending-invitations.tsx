"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, X } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Badge, roleBadgeVariant } from "@/app/components/ui/badge";
import { EmptyState } from "@/app/components/ui/empty-state";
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
        variant="danger-icon"
        onClick={cancel}
        disabled={pending}
        aria-label="Cancel invitation"
        title="Cancel invitation"
        className="px-2"
      >
        <X className="size-4" aria-hidden="true" />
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
    return (
      <EmptyState
        icon={<Mail className="size-5" aria-hidden="true" />}
        title="No pending invitations"
        description="Invitations you send will show up here."
      />
    );
  }

  return (
    <ul className="divide-y divide-gray-200">
      {invitations.map((invitation) => (
        <li
          key={invitation.id}
          className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500">
              <Mail className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-gray-900">
                {invitation.email}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Badge variant={roleBadgeVariant(invitation.role)}>
              {invitation.role}
            </Badge>
            <CancelInvitationButton invitationId={invitation.id} />
          </div>
        </li>
      ))}
    </ul>
  );
}
