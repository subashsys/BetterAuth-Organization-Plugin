"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  LayoutGrid,
  Menu,
  StickyNote,
  UserPlus,
  X,
} from "lucide-react";
import { Avatar, getInitials, getAvatarColor } from "@/app/components/ui/avatar";
import { SignOutButton } from "@/app/components/sign-out-button";

type SidebarUser = { name: string; email: string };
type SidebarOrg = { id: string; name: string };

const navLink =
  "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500";

function SidebarContent({
  user,
  organizations,
  currentOrgId,
  canInvite,
  onNavigate,
}: {
  user: SidebarUser;
  organizations: SidebarOrg[];
  currentOrgId?: string;
  canInvite: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center gap-2 border-b border-gray-200 px-4">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
        >
          <span className="flex size-7 items-center justify-center rounded-md bg-indigo-600 text-white">
            <LayoutGrid className="size-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-gray-900">Notes</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          aria-current={pathname === "/dashboard" ? "page" : undefined}
          className={`${navLink} ${
            pathname === "/dashboard"
              ? "bg-indigo-50 text-indigo-700"
              : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          }`}
        >
          <LayoutDashboard className="size-4" aria-hidden="true" />
          Dashboard
        </Link>

        <p className="mb-1 mt-6 px-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
          Organizations
        </p>

        <ul className="space-y-1">
          {organizations.map((org) => {
            const isActive = Boolean(
              currentOrgId && org.id === currentOrgId
            );
            return (
              <li key={org.id}>
                <Link
                  href={`/org/${org.id}`}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  className={`${navLink} ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex size-5 shrink-0 items-center justify-center rounded text-[10px] font-semibold ${
                      isActive
                        ? "bg-indigo-600 text-white"
                        : `${getAvatarColor(org.name)}`
                    }`}
                  >
                    {getInitials(org.name).slice(0, 1)}
                  </span>
                  <span className="truncate">{org.name}</span>
                </Link>

                {isActive ? (
                  <ul className="ml-4 mt-1 space-y-1 border-l border-gray-200 pl-3">
                    <li>
                      <Link
                        href={`/org/${org.id}`}
                        onClick={onNavigate}
                        aria-current={
                          pathname === `/org/${org.id}` ? "page" : undefined
                        }
                        className={`${navLink} ${
                          pathname === `/org/${org.id}`
                            ? "bg-indigo-50 text-indigo-700"
                            : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                        }`}
                      >
                        <StickyNote className="size-4" aria-hidden="true" />
                        Notes
                      </Link>
                    </li>
                    {canInvite ? (
                      <li>
                        <Link
                          href={`/org/${org.id}/invite`}
                          onClick={onNavigate}
                          aria-current={
                            pathname === `/org/${org.id}/invite`
                              ? "page"
                              : undefined
                          }
                          className={`${navLink} ${
                            pathname === `/org/${org.id}/invite`
                              ? "bg-indigo-50 text-indigo-700"
                              : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                          }`}
                        >
                          <UserPlus className="size-4" aria-hidden="true" />
                          Invite people
                        </Link>
                      </li>
                    ) : null}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>

        {organizations.length === 0 ? (
          <p className="px-3 py-2 text-xs text-gray-500">
            No organizations yet.
          </p>
        ) : null}

      </nav>

      <div className="flex items-center gap-2 border-t border-gray-200 px-3 py-3">
        <Avatar name={user.name || user.email} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-gray-900">
            {user.name || user.email}
          </p>
          <p className="truncate text-xs text-gray-500">{user.email}</p>
        </div>
        <SignOutButton />
      </div>
    </div>
  );
}

export function Sidebar({
  user,
  organizations,
  currentOrgId,
  canInvite,
}: {
  user: SidebarUser;
  organizations: SidebarOrg[];
  currentOrgId?: string;
  canInvite: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 lg:hidden">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-md bg-indigo-600 text-white">
            <LayoutGrid className="size-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-gray-900">Notes</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="inline-flex size-9 items-center justify-center rounded-md text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/20"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-60 border-r border-gray-200 bg-white shadow-lg">
            <SidebarContent
              user={user}
              organizations={organizations}
              currentOrgId={currentOrgId}
              canInvite={canInvite}
              onNavigate={() => setOpen(false)}
            />
          </aside>
        </div>
      ) : null}

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 border-r border-gray-200 bg-white lg:block">
        <SidebarContent
          user={user}
          organizations={organizations}
          currentOrgId={currentOrgId}
          canInvite={canInvite}
        />
      </aside>
    </>
  );
}
