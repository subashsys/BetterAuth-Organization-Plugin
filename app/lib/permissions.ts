import { createAccessControl } from "better-auth/plugins/access";
import {
  adminAc,
  defaultStatements,
  memberAc,
  ownerAc,
} from "better-auth/plugins/organization/access";

const statement = {
  ...defaultStatements,
  note: ["create", "delete", "deleteAny"],
} as const;

export const ac = createAccessControl(statement);

export const member = ac.newRole({
  ...memberAc.statements,
  note: ["create", "delete"],
});

export const admin = ac.newRole({
  ...adminAc.statements,
  note: ["create", "delete", "deleteAny"],
});

export const owner = ac.newRole({
  ...ownerAc.statements,
  note: ["create", "delete", "deleteAny"],
});

export const roles = { member, admin, owner };

type PermissionStatements = typeof ac.statements;

export type OrgPermissions = {
  [K in keyof PermissionStatements]?: Array<PermissionStatements[K][number]>;
};
