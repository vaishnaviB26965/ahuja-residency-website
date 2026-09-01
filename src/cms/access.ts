import type {
  Access,
  CollectionBeforeChangeHook,
  CollectionBeforeOperationHook,
  FieldAccess,
  GlobalBeforeChangeHook,
  GlobalBeforeOperationHook,
} from "payload";
import { Forbidden } from "payload";

import { usesHostedMediaStorage } from "./media-storage-policy.ts";

export const userRoles = ["administrator", "editor"] as const;

export type UserRole = (typeof userRoles)[number];

type UserWithRole = {
  id?: number | string;
  role?: unknown;
};

type RuntimeEnvironment = Readonly<Record<string, string | undefined>>;

export function isAdministrator(user: unknown): user is UserWithRole & {
  role: "administrator";
} {
  return isUserWithRole(user) && user.role === "administrator";
}

export const authenticated: Access = ({ req }) => Boolean(req.user);

export const createMediaWithDurableStorage: Access = ({ req }) =>
  Boolean(req.user) &&
  (usesHostedMediaStorage() || canManagePublishedContent());

export function canManagePublishedContent(
  environment: RuntimeEnvironment = process.env,
) {
  if (environment.VERCEL === "1") return isProductionDeployment(environment);

  return (
    environment.CMS_ALLOW_LOCAL_RELEASES === "1" &&
    hasLoopbackDatabase(environment.DATABASE_URL)
  );
}

export function isProductionDeployment(
  environment: RuntimeEnvironment = process.env,
) {
  return (
    environment.VERCEL === "1" && environment.VERCEL_ENV === "production"
  );
}

export const releaseAdministrators: Access = ({ req }) =>
  isAdministrator(req.user) && canManagePublishedContent();

export const releaseAdministratorsOrSelf: Access = ({ req }) => {
  if (isAdministrator(req.user) && canManagePublishedContent()) {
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

export const releaseAdministratorField: FieldAccess = ({ req }) =>
  isAdministrator(req.user) && canManagePublishedContent();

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

  return (
    data?._status !== "published" ||
    (isAdministrator(req.user) && canManagePublishedContent())
  );
};

export const updateDraftsOrManagePublishedContent: Access = ({ data, req }) => {
  if (!req.user) {
    return false;
  }

  return (
    data?._status !== "published" ||
    (isAdministrator(req.user) && canManagePublishedContent())
  );
};

export const requireAdministratorToPublishCollection: CollectionBeforeChangeHook =
  ({ data, req }) => {
    if (
      !isExplicitDraftWrite(data, req) &&
      !(isAdministrator(req.user) && canManagePublishedContent())
    ) {
      throw new Forbidden(req.t);
    }

    return data;
  };

export const requireAdministratorToPublishGlobal: GlobalBeforeChangeHook = ({
  data,
  req,
}) => {
  if (
    !isExplicitDraftWrite(data, req) &&
    !(isAdministrator(req.user) && canManagePublishedContent())
  ) {
    throw new Forbidden(req.t);
  }

  return data;
};

export const requireAdministratorToRestoreCollectionVersion: CollectionBeforeOperationHook =
  ({ args, operation, req }) => {
    if (operation !== "restoreVersion") {
      return args;
    }

    if (args.draft === true) {
      req.context.restoreAsDraft = true;
      return args;
    }

    if (!(isAdministrator(req.user) && canManagePublishedContent())) {
      throw new Forbidden(req.t);
    }

    return args;
  };

export const requireAdministratorToRestoreGlobalVersion: GlobalBeforeOperationHook =
  ({ args, operation, req }) => {
    if (operation !== "restoreVersion") {
      return args;
    }

    // Payload restores a Global into its main row even when `draft` is true, and
    // does not run the Global beforeChange hook on that path.
    if (!(isAdministrator(req.user) && canManagePublishedContent())) {
      throw new Forbidden(req.t);
    }

    return args;
  };

function isExplicitDraftWrite(
  data: Record<string, unknown>,
  req: Parameters<CollectionBeforeChangeHook>[0]["req"],
) {
  if (req.context.restoreAsDraft === true) {
    return true;
  }

  const draftQuery = req.query?.draft;
  const savesDraft = draftQuery === true || draftQuery === "true";

  return savesDraft && data._status !== "published";
}

function hasLoopbackDatabase(databaseUrl: string | undefined) {
  if (!databaseUrl) {
    return false;
  }

  try {
    const url = new URL(databaseUrl);
    const hostname = url.hostname;
    return (
      (hostname === "localhost" ||
        hostname === "127.0.0.1" ||
        hostname === "[::1]" ||
        hostname === "::1") &&
      url.port === "5433" &&
      url.pathname === "/ahuja_residences"
    );
  } catch {
    return false;
  }
}

function isUserWithRole(user: unknown): user is UserWithRole {
  return typeof user === "object" && user !== null;
}
