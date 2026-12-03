import { LoginForm } from "./login-form";
import { safeNextPath } from "@/app/lib/utils";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return <LoginForm next={safeNextPath(next)} />;
}
