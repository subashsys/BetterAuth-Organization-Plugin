import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Bricolage_Grotesque } from "next/font/google";
import { auth } from "@/app/lib/auth";

const APP_NAME = "Notes";

const font = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
});

/*
  paper  #FAF8F5   page
  tint   #F5F1EA   alternate bands
  ink    #16150F   text
  muted  #6A655A   secondary text
  line   #E2DBCD   hairlines
  accent indigo-700
*/

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]";

const btnPrimary = `inline-flex items-center justify-center rounded-full bg-[#16150F] px-6 py-3 text-[15px] font-medium text-[#FAF8F5] transition-colors hover:bg-indigo-700 ${focus}`;
const btnSecondary = `inline-flex items-center justify-center rounded-full border border-[#CFC7B6] px-6 py-3 text-[15px] font-medium text-[#16150F] transition-colors hover:bg-[#F0EBE1] ${focus}`;

const steps = [
  {
    title: "Create an organization",
    text: "Give your workspace a name. You become its owner.",
  },
  {
    title: "Invite your team",
    text: "Send an invitation by email and choose a role for each person.",
  },
  {
    title: "Share your notes",
    text: "Everyone works in the same place, with permissions that match their role.",
  },
];

const features = [
  {
    title: "Each team is walled off",
    text: "Notes, people and permissions belong to one organization. Nothing carries over to another.",
  },
  {
    title: "Permissions are checked on the server",
    text: "Hiding a button is not security. Every action is verified against the person's role before it runs.",
  },
  {
    title: "Invitations arrive in the app",
    text: "When someone signs in, any invitations sent to their email are waiting on the dashboard to accept or decline.",
  },
  {
    title: "One login, any number of teams",
    text: "Own one workspace, belong to another. Your role is always the one you hold in the workspace you are in.",
  },
];

const roles = [
  {
    name: "Member",
    lead: "Can",
    items: ["Add notes", "Delete their own notes"],
  },
  {
    name: "Admin",
    lead: "Everything a member can, and",
    items: ["Delete anyone's notes", "Invite people"],
  },
  {
    name: "Owner",
    lead: "Everything an admin can, and",
    items: ["Invite other owners"],
  },
];

function LogoMark({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="2" y="7" width="13" height="13" rx="3" fill="#4338CA" />
      <rect
        x="9"
        y="3.5"
        width="13"
        height="13"
        rx="3"
        fill="none"
        stroke="#16150F"
        strokeWidth="1.75"
      />
    </svg>
  );
}

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="text-base font-semibold tracking-tight text-[#16150F]">
        {APP_NAME}
      </span>
    </span>
  );
}

function Avatar({ initials, tone }: { initials: string; tone: string }) {
  return (
    <span
      className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${tone}`}
    >
      {initials}
    </span>
  );
}

type SampleNote = {
  initials: string;
  tone: string;
  name: string;
  text: string;
  canDelete: boolean;
};

function Workspace({
  name,
  role,
  isOwner,
  notes,
  summary,
  delay,
  className = "",
}: {
  name: string;
  role: string;
  isOwner: boolean;
  notes: SampleNote[];
  summary: string;
  delay: string;
  className?: string;
}) {
  return (
    <div
      className={`enter overflow-hidden rounded-lg border border-[#E2DBCD] bg-white ${className}`}
      style={{ animationDelay: delay }}
    >
      <div className="flex items-center justify-between border-b border-[#E2DBCD] px-5 py-4">
        <h3 className="text-lg font-semibold tracking-tight">{name}</h3>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isOwner
              ? "bg-indigo-700 text-white"
              : "border border-[#CFC7B6] text-[#6A655A]"
          }`}
        >
          {role}
        </span>
      </div>

      <ul className="divide-y divide-[#EDE7DA]">
        {notes.map((n) => (
          <li key={n.text} className="flex gap-3.5 px-5 py-4">
            <Avatar initials={n.initials} tone={n.tone} />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-semibold">{n.name}</p>
                {n.canDelete && (
                  <span className="text-xs text-[#8A8578] underline underline-offset-2">
                    Delete
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[#6A655A]">
                {n.text}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <p className="border-t border-[#E2DBCD] bg-[#FAF8F5] px-5 py-3 text-xs text-[#6A655A]">
        {summary}
      </p>
    </div>
  );
}

export default async function HomePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect("/dashboard");

  return (
    <div
      className={`${font.className} min-h-screen bg-[#FAF8F5] text-[#16150F] antialiased selection:bg-indigo-700 selection:text-white`}
    >
      <style>{`
        @keyframes enter { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        .enter { animation: enter .9s cubic-bezier(.2,.7,.2,1) both; }
        @media (prefers-reduced-motion: reduce) { .enter { animation: none; } }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#E2DBCD] bg-[#FAF8F5]/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" aria-label={APP_NAME} className={`rounded ${focus}`}>
            <Logo />
          </Link>
          <nav className="flex items-center gap-1 sm:gap-3">
            <Link
              href="/login"
              className={`rounded px-3 py-2 text-[15px] font-medium text-[#6A655A] transition-colors hover:text-[#16150F] ${focus}`}
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className={`inline-flex items-center rounded-full bg-[#16150F] px-4 py-2 text-[15px] font-medium text-[#FAF8F5] transition-colors hover:bg-indigo-700 ${focus}`}
            >
              Sign up
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-24 pt-16 md:pb-32 md:pt-24">
          <h1 className="max-w-3xl text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl md:text-7xl">
            Every team gets its own workspace.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#6A655A] md:text-xl">
            Create an organization, invite people with the right role, and keep
            each team&rsquo;s notes where only that team can open them.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className={btnPrimary}>
              Sign up free
            </Link>
            <Link href="/login" className={btnSecondary}>
              Log in
            </Link>
          </div>

          {/* The one memorable element: same person, different role per workspace */}
          <div aria-hidden="true" className="mt-20 md:mt-28">
            <div className="mb-6 flex items-center gap-3">
              <Avatar initials="MR" tone="bg-amber-100 text-amber-900" />
              <p className="text-sm text-[#6A655A]">
                <span className="font-semibold text-[#16150F]">Maya Rossi</span>{" "}
                is in two workspaces, with a different role in each.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-8">
              <Workspace
                name="Acme Studio"
                role="Owner"
                isOwner
                delay="120ms"
                summary="As owner, Maya can delete any note and invite people."
                notes={[
                  {
                    initials: "JK",
                    tone: "bg-sky-100 text-sky-900",
                    name: "Jon K.",
                    text: "Client feedback is in. Main themes: simpler onboarding, clearer pricing.",
                    canDelete: true,
                  },
                  {
                    initials: "MR",
                    tone: "bg-amber-100 text-amber-900",
                    name: "Maya R.",
                    text: "Kickoff agenda drafted. Add anything missing before Thursday.",
                    canDelete: true,
                  },
                ]}
              />
              <Workspace
                name="Side Project"
                role="Member"
                isOwner={false}
                delay="300ms"
                className="md:mt-12"
                summary="As member, Maya can delete only her own notes."
                notes={[
                  {
                    initials: "SB",
                    tone: "bg-emerald-100 text-emerald-900",
                    name: "Sam B.",
                    text: "Landing copy v2 is ready for review.",
                    canDelete: false,
                  },
                  {
                    initials: "MR",
                    tone: "bg-amber-100 text-amber-900",
                    name: "Maya R.",
                    text: "Pushed the new logo files to the shared folder.",
                    canDelete: true,
                  },
                ]}
              />
            </div>
          </div>
        </section>

        {/* How it works (a real sequence) */}
        <section className="border-y border-[#E2DBCD] bg-[#F5F1EA]">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <h2 className="max-w-xl text-3xl font-semibold leading-[1.1] tracking-[-0.025em] md:text-5xl">
              Set up in three steps
            </h2>
            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-[#CFC7B6] pt-6">
                  <span className="text-sm font-semibold text-indigo-700">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-[#6A655A]">
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.025em] md:text-5xl">
                One account, many workspaces
              </h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-[#6A655A] md:text-lg">
                Built for people who work with more than one team and need each
                to stay separate.
              </p>
            </div>

            <dl className="divide-y divide-[#E2DBCD] border-y border-[#E2DBCD] lg:col-span-7">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="grid gap-2 py-7 sm:grid-cols-[1fr_1.2fr] sm:gap-8"
                >
                  <dt className="text-base font-semibold tracking-tight">
                    {f.title}
                  </dt>
                  <dd className="text-[15px] leading-relaxed text-[#6A655A]">
                    {f.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Roles */}
        <section className="border-y border-[#E2DBCD] bg-[#F5F1EA]">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <h2 className="max-w-xl text-3xl font-semibold leading-[1.1] tracking-[-0.025em] md:text-5xl">
              Three roles, each with a clear limit
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#6A655A] md:text-lg">
              Pick a role when you send an invitation. Each role includes
              everything in the one before it.
            </p>

            <div className="mt-14 grid divide-y divide-[#E2DBCD] overflow-hidden rounded-lg border border-[#E2DBCD] bg-[#FAF8F5] md:grid-cols-3 md:divide-x md:divide-y-0">
              {roles.map((r) => (
                <div key={r.name} className="p-8">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {r.name}
                  </h3>
                  <p className="mt-3 text-sm text-[#6A655A]">{r.lead}</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] marker:text-indigo-700">
                    {r.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 rounded-2xl bg-[#16150F] p-10 md:flex-row md:items-center md:justify-between md:p-16">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#FAF8F5] md:text-5xl">
                Start with one workspace.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A8A294] md:text-lg">
                Create your account, name an organization and invite your first
                teammate.
              </p>
            </div>
            <Link
              href="/signup"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] px-6 py-3 text-[15px] font-medium text-[#16150F] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#16150F]"
            >
              Sign up free
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2DBCD]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-[#6A655A]">
              Shared workspaces for teams.
            </p>
          </div>
          <div className="flex items-center gap-6 text-[15px]">
            <Link
              href="/login"
              className={`rounded text-[#6A655A] transition-colors hover:text-[#16150F] ${focus}`}
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className={`rounded text-[#6A655A] transition-colors hover:text-[#16150F] ${focus}`}
            >
              Sign up
            </Link>
          </div>
        </div>
        <div className="border-t border-[#E2DBCD]">
          <p className="mx-auto max-w-6xl px-6 py-5 text-sm text-[#8A8578]">
            &copy; {new Date().getFullYear()} {APP_NAME}
          </p>
        </div>
      </footer>
    </div>
  );
}