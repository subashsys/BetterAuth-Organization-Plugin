import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { organization } from "better-auth/plugins";
import { db } from "@/app/lib/db";
import { ac, roles } from "@/app/lib/permissions";

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true },
  plugins: [
    organization({
      ac,
      roles,
      // Invitation emails are not sent: log a clear block with the invite link.
      async sendInvitationEmail(data) {
        const baseUrl =
          process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
        const link = `${baseUrl}/accept-invitation/${data.id}`;

        console.log(
          [
            "----------------------------------------------------------------",
            "INVITATION (email not sent, link logged instead)",
            `Invited email:   ${data.email}`,
            `Role:            ${data.role}`,
            `Organization:    ${data.organization.name}`,
            `Inviter:         ${data.inviter.user.name}`,
            `Invitation link: ${link}`,
            "----------------------------------------------------------------",
          ].join("\n")
        );
      },
    }),
  ],
});
