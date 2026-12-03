"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import { AuthCard } from "@/app/components/auth-card";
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
    <AuthCard
      title="You've been invited"
      subtitle="Accept the invitation to join the organization."
    >
      <div className="space-y-4">
        <div className="rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-600">
          Logged in as{" "}
          <span className="font-medium text-gray-900">{email}</span>
        </div>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <Button
          type="button"
          onClick={accept}
          disabled={pending}
          className="w-full"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Check className="size-4" aria-hidden="true" />
          )}
          {pending ? "Accepting..." : "Accept invitation"}
        </Button>
      </div>
    </AuthCard>
  );
}
