"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { authClient } from "@/app/lib/auth-client";

export default function CreateOrganizationPage() {
  const router = useRouter();
  const [name, setName] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const slug = name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");
    const { error } = await authClient.organization.create({ name, slug });
    if (error) return alert(error.message);
    router.push("/dashboard");
  }

  return (
    <main className="mx-auto w-full max-w-sm mt-16 px-4">
      <h1 className="text-xl font-semibold mb-6">Create organization</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input placeholder="Organization name" value={name} onChange={(e) => setName(e.target.value)} />
        <Button type="submit">Create</Button>
      </form>
    </main>
  );
}