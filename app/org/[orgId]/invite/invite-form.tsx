"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Mail, Send } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input, Select } from "@/app/components/ui/input";
import { authClient } from "@/app/lib/auth-client";
import { inviteEmailSchema } from "@/app/validations/invitation.schema";

type InviteRole = "member" | "admin" | "owner";

export function InviteForm({
  organizationId,
  canInviteOwner,
}: {
  organizationId: string;
  canInviteOwner: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<InviteRole>("member");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setDone("");

    const parsed = inviteEmailSchema.safeParse(email.trim().toLowerCase());
    if (!parsed.success) {
      setError("Enter a valid email address.");
      return;
    }

    setPending(true);
    const { error } = await authClient.organization.inviteMember({
      email: parsed.data,
      role,
      organizationId,
    });
    setPending(false);

    if (error) {
      setError(error.message ?? "Could not create the invitation.");
      return;
    }

    setEmail("");
    setRole("member");
    setDone("Invitation created. Check the server console for the link.");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="invite-email"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Email address
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <Input
            id="invite-email"
            type="email"
            placeholder="teammate@example.com"
            className="pl-9"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="invite-role"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Role
        </label>
        <Select
          id="invite-role"
          value={role}
          onChange={(e) => setRole(e.target.value as InviteRole)}
        >
          <option value="member">Member</option>
          <option value="admin">Admin</option>
          {canInviteOwner ? <option value="owner">Owner</option> : null}
        </Select>
      </div>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {done ? <p className="text-sm text-emerald-600">{done}</p> : null}

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {pending ? "Inviting..." : "Send invitation"}
      </Button>
    </form>
  );
}
