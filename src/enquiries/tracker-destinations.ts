import { TRACKER_FORMS, getTrackerHeaders, type TrackerKind } from "./tracker-schema.ts";
import type { SheetsEnvironment } from "./google-identity.ts";

export type TrackerDestination = {
  spreadsheetId: string;
  sheetId: number;
  tableId: string;
};

export function trackerMatchesEnvironment(target: TrackerDestination, environment: SheetsEnvironment) {
  if (!["production", "preview", "development"].includes(environment)) return false;
  return Object.values(destinations[environment === "production" ? "production" : "test"]).some((allowed) =>
    target.spreadsheetId === allowed.spreadsheetId && target.sheetId === allowed.sheetId && target.tableId === allowed.tableId);
}

// Verified native file/tab/table IDs. Provisioning evidence lives in research/.
const destinations = {
  "test": {
    "hotel": {
      "spreadsheetId": "1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE",
      "sheetId": 439255636,
      "tableId": "777188187"
    },
    "apartment": {
      "spreadsheetId": "1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE",
      "sheetId": 1518957913,
      "tableId": "1103746153"
    },
    "contact": {
      "spreadsheetId": "1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE",
      "sheetId": 1713927453,
      "tableId": "727686682"
    },
    "managed-housing": {
      "spreadsheetId": "1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE",
      "sheetId": 704783492,
      "tableId": "581645456"
    },
    "partner": {
      "spreadsheetId": "1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE",
      "sheetId": 732653746,
      "tableId": "435339159"
    },
    "restaurant": {
      "spreadsheetId": "1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE",
      "sheetId": 319815646,
      "tableId": "400300076"
    },
    "banquet": {
      "spreadsheetId": "1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE",
      "sheetId": 1541129046,
      "tableId": "1345834502"
    },
    "banquets-landing": {
      "spreadsheetId": "1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE",
      "sheetId": 1902857320,
      "tableId": "535271276"
    }
  },
  "production": {
    "hotel": {
      "spreadsheetId": "1W4868ehG7sdSMAvfqe7n51xz7AR_630l9An7_JreCi4",
      "sheetId": 229868005,
      "tableId": "1455410258"
    },
    "contact": {
      "spreadsheetId": "1W4868ehG7sdSMAvfqe7n51xz7AR_630l9An7_JreCi4",
      "sheetId": 164694091,
      "tableId": "2093470543"
    },
    "apartment": {
      "spreadsheetId": "1JCVUxm1eT7VdEmMV2GLd8CMv_LiqMehF04XWMbOAbyg",
      "sheetId": 897245025,
      "tableId": "630263043"
    },
    "managed-housing": {
      "spreadsheetId": "1JCVUxm1eT7VdEmMV2GLd8CMv_LiqMehF04XWMbOAbyg",
      "sheetId": 95435133,
      "tableId": "702222945"
    },
    "restaurant": {
      "spreadsheetId": "1a6Caj20tHccnlPA9mTK4zgoeMz3ysXR9tXhfooSG0L0",
      "sheetId": 1448868007,
      "tableId": "41617759"
    },
    "banquet": {
      "spreadsheetId": "1a6Caj20tHccnlPA9mTK4zgoeMz3ysXR9tXhfooSG0L0",
      "sheetId": 2098640118,
      "tableId": "1973141511"
    },
    "banquets-landing": {
      "spreadsheetId": "1a6Caj20tHccnlPA9mTK4zgoeMz3ysXR9tXhfooSG0L0",
      "sheetId": 86872386,
      "tableId": "658951367"
    },
    "partner": {
      "spreadsheetId": "1JPjZ-goGNiTi7TsAYpxkEFR4lgcuvByjKyhMKvN8v80",
      "sheetId": 1563424680,
      "tableId": "257311871"
    }
  }
} satisfies Record<"test" | "production", Record<TrackerKind, TrackerDestination>>;

export function getTrackerDestination(environment: SheetsEnvironment, kind: TrackerKind) {
  if (!Object.hasOwn(TRACKER_FORMS, kind)) throw new Error("Unknown Google tracker kind");
  if (environment !== "production" && environment !== "preview" && environment !== "development") {
    throw new Error("Unknown Google tracker environment");
  }
  return {
    ...destinations[environment === "production" ? "production" : "test"][kind],
    title: TRACKER_FORMS[kind].title,
    headers: getTrackerHeaders(kind),
    kind,
  };
}
