import type {
  Access,
  CollectionBeforeChangeHook,
  FieldAccess,
  GlobalBeforeChangeHook,
} from "payload";
import { Forbidden } from "payload";

export const userRoles = ["administrator", "editor"] as const;

export type UserRole = (typeof userRoles)[number];

type UserWithRole = {
  id?: number | string;
  role?: unknown;
};

export function isAdministrator(user: unknown): user is UserWithRole & {
  role: "administrator";
} {
  return isUserWithRole(user) && user.role === "administrator";
}

export const authenticated: Access = ({ req }) => Boolean(req.user);

export const administrators: Access = ({ req }) =>
  isAdministrator(req.user);

export const administratorsOrSelf: Access = ({ req }) => {
  if (isAdministrator(req.user)) {
    return true;
  }

  if (!isUserWithRole(req.user) || req.user.id === undefined) {
    return false;
  }

  return {
    id: {
      equals: req.user.id,
    },
  };
};

export const administratorField: FieldAccess = ({ req }) =>
  isAdministrator(req.user);

export const authenticatedField: FieldAccess = ({ req }) => Boolean(req.user);

export const authenticatedOrPublished: Access = ({ req }) =>
  req.user
    ? true
    : {
        _status: {
          equals: "published",
        },
      };

export const createDraftsOrPublishAsAdministrator: Access = ({ data, req }) => {
  if (!req.user) {
    return false;
  }

  return data?._status !== "published" || isAdministrator(req.user);
};

export const requireAdministratorToPublishCollection: CollectionBeforeChangeHook =
  ({ data, req }) => {
    if (!isAdministrator(req.user) && data._status !== "draft") {
      throw new Forbidden(req.t);
    }

    return data;
  };

export const requireAdministratorToPublishGlobal: GlobalBeforeChangeHook = ({
  data,
  req,
}) => {
  if (!isAdministrator(req.user) && data._status !== "draft") {
    throw new Forbidden(req.t);
  }

  return data;
};

function isUserWithRole(user: unknown): user is UserWithRole {
  return typeof user === "object" && user !== null;
}
