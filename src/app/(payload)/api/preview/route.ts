import config from "@payload-config";
import { draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { getPayload } from "payload";

import { isAllowedPreviewPath } from "@/cms/preview-path.mjs";

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path");

  if (!path || !isAllowedPreviewPath(path)) {
    return new Response("Invalid preview path", {
      headers: { "Cache-Control": "no-store" },
      status: 400,
    });
  }

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  const draft = await draftMode();

  if (!user) {
    draft.disable();
    return new Response("You are not allowed to preview this page", {
      headers: { "Cache-Control": "no-store" },
      status: 403,
    });
  }

  draft.enable();
  const response = NextResponse.redirect(new URL(path, request.url), 307);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
