import path from "node:path";
import type {
  Access,
  CollectionBeforeChangeHook,
  CollectionBeforeDeleteHook,
  CollectionBeforeOperationHook,
  CollectionConfig,
  TextFieldSingleValidation,
} from "payload";
import { APIError } from "payload";

import {
  authenticatedField,
  createMediaWithDurableStorage,
  releaseAdministrators,
} from "@/cms/access";
import { importSourceField } from "@/cms/fields";
import {
  getHostedMediaOperationBlockReason,
  hasHostedMediaClientUploadDescriptor,
  hasHostedMediaControlledUpdateData,
  hasHostedMediaUploadEdits,
  hostedMediaStoragePolicy,
  isCloudStorageMetadataUpdate,
  sanitizeHostedMediaCreateData,
  sanitizeHostedMediaUpdateData,
  shouldBlockHostedMediaDestruction,
} from "@/cms/media-storage-policy";
import {
  revalidateDeletedPropertyMedia,
  revalidatePropertyMedia,
} from "@/collections/hooks/revalidatePropertyDependencies";
import {
  revalidateDeletedPostMedia,
  revalidatePostMedia,
} from "@/collections/hooks/revalidatePost";
import {
  revalidateDeletedResourceMedia,
  revalidateResourceMedia,
} from "@/collections/hooks/revalidateResourcePage";
import {
  revalidateDeletedVenueMedia,
  revalidateVenueMedia,
} from "@/collections/hooks/revalidateVenue";
import { revalidateDeletedTeamMedia, revalidateTeamMedia } from "@/collections/hooks/revalidateTeam";
import {
  revalidateDeletedWebStoryMedia,
  revalidateWebStoryMedia,
} from "@/collections/hooks/revalidateWebStory";

const validateAltText: TextFieldSingleValidation = (value, { siblingData }) => {
  if (
    typeof siblingData === "object" &&
    siblingData !== null &&
    "decorative" in siblingData &&
    siblingData.decorative === true
  ) {
    return true;
  }

  return (
    (typeof value === "string" && value.trim().length > 0) ||
    "Add alt text, or mark this image as decorative."
  );
};

const deleteMedia: Access = (args) => {
  if (shouldBlockHostedMediaDestruction()) {
    return false;
  }

  return releaseAdministrators(args);
};

const updateMedia: Access = (args) =>
  isCloudStorageMetadataUpdate(args.req.context) || releaseAdministrators(args);

const prepareMediaFile: CollectionBeforeChangeHook = ({
  data,
  operation,
  req,
}) => {
  if (!shouldBlockHostedMediaDestruction() && req.file) {
    return { ...data, prefix: "" };
  }

  if (
    operation === "update" &&
    shouldBlockHostedMediaDestruction() &&
    req.file
  ) {
    throw new APIError(
      "Hosted media files cannot be replaced until independent Blob backup and restore has been proven. Create a new Media item instead.",
      409,
    );
  }

  return data;
};

const protectHostedMediaBeforeFileProcessing: CollectionBeforeOperationHook =
  async ({ args, operation, req }) => {
    if (
      !shouldBlockHostedMediaDestruction() ||
      (operation !== "create" &&
        operation !== "update" &&
        operation !== "updateByID")
    ) {
      return args;
    }

    const operationKind = operation === "create" ? "create" : "update";

    if (
      operationKind === "update" &&
      isCloudStorageMetadataUpdate(req.context)
    ) {
      return args;
    }

    const blockReason = getHostedMediaOperationBlockReason({
      hasClientUploadContext: hasHostedMediaClientUploadDescriptor(req.file),
      hasFile: Boolean(req.file),
      hasUploadEdits: hasHostedMediaUploadEdits(req.query),
      operation: operationKind,
    });

    if (blockReason) {
      throw new APIError(
        blockReason === "missing-direct-file"
          ? "Upload a Media file directly. Remote and derived file creation is disabled."
          : "Hosted media file replacement and direct client upload are disabled until independent Blob backup and restore has been proven.",
        409,
      );
    }

    const data = args.data as Record<string, unknown>;

    if (operationKind === "create") {
      return {
        ...args,
        data: sanitizeHostedMediaCreateData(data),
      };
    }

    if (!hasHostedMediaControlledUpdateData(data)) {
      return args;
    }

    if (!("id" in args)) {
      throw new APIError(
        "Bulk changes to hosted Media file fields are disabled.",
        409,
      );
    }

    const original = await req.payload.findByID({
      collection: "media",
      depth: 0,
      id: args.id,
      overrideAccess: true,
      req,
      showHiddenFields: true,
    });
    const sanitized = sanitizeHostedMediaUpdateData(
      data,
      original as unknown as Record<string, unknown>,
    );

    if (!sanitized) {
      throw new APIError(
        "Hosted Media file fields are immutable. Create a new Media item instead.",
        409,
      );
    }

    return {
      ...args,
      data: sanitized,
    };
  };

const preventHostedMediaDeletion: CollectionBeforeDeleteHook = () => {
  if (shouldBlockHostedMediaDestruction()) {
    throw new APIError(
      "Hosted media cannot be deleted until independent Blob backup and restore has been proven.",
      409,
    );
  }
};

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    create: createMediaWithDurableStorage,
    delete: deleteMedia,
    read: () => true,
    update: updateMedia,
  },
  admin: {
    defaultColumns: ["filename", "alt", "updatedAt"],
    group: "Content",
    useAsTitle: "filename",
  },
  fields: [
    {
      name: "alt",
      type: "text",
      admin: {
        description: "Describe the image's purpose for guests using a screen reader.",
      },
      label: "Alt text",
      localized: true,
      validate: validateAltText,
    },
    {
      name: "decorative",
      type: "checkbox",
      admin: {
        description:
          "Use only when the image adds no information and should be ignored by screen readers.",
      },
      defaultValue: false,
      label: "Decorative image",
    },
    {
      name: "credit",
      type: "text",
      label: "Credit",
    },
    {
      name: "rightsNotes",
      type: "textarea",
      admin: {
        description: "Internal usage, licence, or expiry notes. Never shown publicly.",
      },
      access: {
        read: authenticatedField,
      },
      label: "Rights notes",
    },
    importSourceField(),
  ],
  hooks: {
    afterChange: [
      revalidatePropertyMedia,
      revalidatePostMedia,
      revalidateResourceMedia,
      revalidateVenueMedia,
      revalidateTeamMedia,
      revalidateWebStoryMedia,
    ],
    afterDelete: [
      revalidateDeletedPropertyMedia,
      revalidateDeletedPostMedia,
      revalidateDeletedResourceMedia,
      revalidateDeletedVenueMedia,
      revalidateDeletedTeamMedia,
      revalidateDeletedWebStoryMedia,
    ],
    beforeChange: [prepareMediaFile],
    beforeDelete: [preventHostedMediaDeletion],
    beforeOperation: [protectHostedMediaBeforeFileProcessing],
  },
  upload: {
    focalPoint: true,
    hideRemoveFile: shouldBlockHostedMediaDestruction(),
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    pasteURL: hostedMediaStoragePolicy.pasteURL,
    staticDir: path.resolve(process.cwd(), "media"),
  },
};
