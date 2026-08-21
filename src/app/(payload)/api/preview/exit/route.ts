import { draftMode } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const draft = await draftMode();
  draft.disable();

  const response = NextResponse.redirect(new URL("/", request.url), 307);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
