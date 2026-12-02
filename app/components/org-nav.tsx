"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function OrgNav({
  organizationId,
  canInvite,
}: {
  organizationId: string;
  canInvite: boolean;
}) {
  const pathname = usePathname();

  const links = [
    { href: `/org/${organizationId}`, label: "Notes" },
    ...(canInvite
      ? [{ href: `/org/${organizationId}/invite`, label: "Invite people" }]
      : []),
  ];

  return (
    <nav className="flex gap-4 text-sm">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={
              isActive
                ? "text-gray-900 font-medium border-b-2 border-gray-900 pb-1"
                : "text-gray-500 hover:text-gray-900"
            }
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
