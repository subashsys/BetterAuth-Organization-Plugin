"use client";
import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { authClient } from "@/app/lib/auth-client";

export function InviteForm() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"member" | "admin">("member");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await authClient.organization.inviteMember({ email, role });
    if (error) return alert(error.message);
    setEmail("");
    alert("Invitation created. Check the server console for the link.");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as "member" | "admin")}
        className="border border-gray-300 rounded px-3 py-2 text-sm bg-white text-gray-900"
      >
        <option value="member">Member</option>
        <option value="admin">Admin</option>
      </select>
      <Button type="submit">Invite</Button>
    </form>
  );
}