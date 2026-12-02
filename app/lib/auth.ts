import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { organization } from "better-auth/plugins";
import { db } from "@/app/lib/db";

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true },
  plugins: [
    organization({
      // TEMP: log the invite link instead of sending an email
      async sendInvitationEmail(data) {
        console.log(
          `Invite ${data.email} as ${data.role}: http://localhost:3000/accept-invitation/${data.id}`
        );
      },
    }),
  ],
});