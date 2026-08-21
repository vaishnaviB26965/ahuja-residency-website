import "server-only";

import config from "@payload-config";
import { getPayload } from "payload";

export function getCmsPayload() {
  return getPayload({ config });
}
