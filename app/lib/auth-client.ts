import { createAuthClient } from "better-auth/react";
import { organizationClient } from "better-auth/client/plugins";
import { ac, roles } from "@/app/lib/permissions";

export const authClient = createAuthClient({
  plugins: [organizationClient({ ac, roles })],
});
