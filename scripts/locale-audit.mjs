import { readFile, readdir } from "node:fs/promises";
import { dirname, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import {
  isStructurallySame,
  parse,
} from "@formatjs/icu-messageformat-parser";
import { auditLocalizedSourceFiles } from "./localized-source-audit.mjs";

function collectMessages(value, locale, path = "", messages = new Map()) {
  if (typeof value === "string") {
    messages.set(path, value);
    return { errors: [], messages };
  }

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {
      errors: [`${locale}:${path || "<root>"} must be an object or string`],
      messages,
    };
  }

  const entries = Object.entries(value);
  if (entries.length === 0) {
    return {
      errors: [`${locale}:${path || "<root>"} must not be empty`],
      messages,
    };
  }

  const errors = [];
  for (const [key, child] of entries) {
    const childPath = path ? `${path}.${key}` : key;
    const collected = collectMessages(child, locale, childPath, messages);
    errors.push(...collected.errors);
  }

  return { errors, messages };
}

function parseMessage(message, locale, path) {
  try {
    return { ast: parse(message, { requiresOtherClause: true }) };
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    return { error: `${locale}:${path} contains invalid ICU syntax: ${detail}` };
  }
}

function messageLiteralText(elements) {
  let value = "";
  for (const element of elements) {
    if (element.type === 0) {
      value += element.value;
    }
    if (Array.isArray(element.children)) {
      value += messageLiteralText(element.children);
    }
    if (element.options) {
      for (const option of Object.values(element.options)) {
        value += messageLiteralText(option.value);
      }
    }
  }
  return value;
}

const approvedInvariantTextValues = new Set([
  "Ahuja Rentals",
  "Ahuja Residences",
  "AIR by Ahuja Residences",
  "Ahuja Residences GCR",
  "Ahuja Residency Mayfield Garden",
  "Ahuja Residency SAGE",
  "AR Suites Sohna Road",
  "AR Suites Jewels Royale",
  "AR Suites KLJ Square",
  "AR Suites Fontana Bay",
  "Ahuja Residency Cyber City I",
  "Ahuja Residency Golf Links",
  "Café Breeze",
  "Cafe Breeze",
  "Asagao",
  "HAYs AIR",
  "HAYs AIR by Ahuja Residences",
  "LimeProp Care",
  "No. of Adults",
  "No. of Children",
  "No. of Rooms",
  "ONE49",
  "Room Details",
  "Yuhi Hospitality",
  "reservations@ahujaresidency.com",
]);

const japaneseScriptPattern =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const latinLetterPattern = /[A-Za-z]/;

const approvedJapaneseLatinTerms = [
  "AHUJA RESIDENCY Pvt.Ltd.",
  "AIR by Ahuja Residences",
  "AIR Conscious Living",
  "Air by Ahuja",
  "AR Suites",
  "AR Suites Sohna Road",
  "AR Suites Jewels Royale",
  "AR Suites KLJ Square",
  "Ahuja Residency Pvt. Ltd.",
  "Ahuja Residency Pvt Ltd",
  "Ahuja Residences",
  "Ahuja Residences GCR",
  "Ahuja Residency",
  "Ahuja Residency Sunder Nagar",
  "Ahuja Residency DLF Phase 2",
  "Ahuja Residency Mayfield Garden",
  "Ahuja Residency SAGE",
  "78@Gokuldham",
  "ONE49",
  "M3M",
  "Ahuja Rentals",
  "Lime PropCare",
  "LimeProp Care",
  "Lime Services",
  "Yuhi Hospitality",
  "The Belaire",
  "The Crest",
  "The Metrozone",
  "Shri Ram College of Commerce",
  "London School of Economics",
  "Harvard Business School",
  "Owner President Management Program",
  "CII Northern Region Council",
  "CII Young Indians",
  "Millennium City Guest House Association",
  "Guru Gobind Singh Indraprastha University",
  "Kamala Nehru College",
  "Jesus and Mary College",
  "International Management Institute",
  "Turn it Around",
  "Young FICCI Ladies Organisation",
  "St. Stephen’s College",
  "IMD Business School",
  "Eternit Everest Ltd.",
  "Group 4 Securicor",
  "SIS India",
  "Rajiv Gandhi Cancer Institute & Research Centre",
  "The Container Corporation of India",
  "Tata Teleservices Ltd",
  "Hughes Software",
  "Oracle Software",
  "Wipro BPO",
  "Quatrro Global Services Ltd.",
  "Tata Management Training Center",
  "Tata Group",
  "Tata",
  "Accenture",
  "Nestlé",
  "Facebook",
  "Instagram",
  "WhatsApp",
  "LinkedIn",
  "YouTube",
  "Café Breeze",
  "Cafe Breeze",
  "Asagao",
  "HAYs AIR",
  "HAYs AIR by Ahuja Residences",
  "AIR",
  "AIR – Conscious Living by Ahuja Residences",
  "Breathe Easy",
  "Asahi",
  "STAY-FIT",
  "SAGE",
  "Hotelogix",
  "TripAdvisor",
  "Booking.com",
  "Airbnb",
  "SynXis",
  "Google",
  "Wi-Fi",
  "B.Com",
  "Hons",
  "DLF",
  "CII",
  "THSC",
  "YPO",
  "FICCI",
  "IMD",
  "IFL",
  "IMFL",
  "JMD",
  "AGM",
  "IMARC",
  "B2B",
  "GST",
  "BHK",
  "NRI",
  "HVAC",
  "LPCS",
  "TTL",
  "FMSS",
  "EHS",
  "KLJ",
  "JCM",
  "MGF",
  "NH",
  "AR",
  "Air",
  "Ahuja",
];

const ignoredJapaneseLatinPatterns = [
  /<\/?[A-Za-z][A-Za-z0-9]*>/g,
  /\{[A-Za-z][A-Za-z0-9_]*/g,
  /\{[^{}]+\}/g,
  /https?:\/\/[^\s<>\"]+/g,
  /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
  /\bwww\.[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+\b/gi,
  /(?<![A-Za-z])\d+[A-Z](?![A-Za-z])/g,
];

function escapePattern(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const approvedJapaneseLatinPatterns = approvedJapaneseLatinTerms
  .toSorted((first, second) => second.length - first.length)
  .map(
    (term) =>
      new RegExp(`(?<![A-Za-z])${escapePattern(term)}(?![A-Za-z])`, "g"),
  );

function unapprovedJapaneseLatinText(value) {
  let residue = value;
  for (const pattern of ignoredJapaneseLatinPatterns) {
    residue = residue.replace(pattern, "");
  }
  for (const pattern of approvedJapaneseLatinPatterns) {
    residue = residue.replace(pattern, "");
  }
  return residue.match(/[A-Za-z]+(?:[ '-][A-Za-z]+)*/)?.[0];
}

function countMatches(value, pattern) {
  return value.match(pattern)?.length ?? 0;
}

function auditJapaneseDayPeriods(sourceValue, translatedValue) {
  const expectedMorning = countMatches(
    sourceValue,
    /\b\d{1,2}(?::\d{2})?\s*AM\b/gi,
  );
  const expectedEvening = countMatches(
    sourceValue,
    /\b\d{1,2}(?::\d{2})?\s*PM\b/gi,
  );
  if (expectedMorning === 0 && expectedEvening === 0) {
    return;
  }

  const receivedMorning = countMatches(translatedValue, /午前/g);
  const receivedEvening = countMatches(translatedValue, /午後/g);
  if (
    expectedMorning !== receivedMorning ||
    expectedEvening !== receivedEvening
  ) {
    return `changes AM/PM meaning: expected ${expectedMorning} 午前 and ${expectedEvening} 午後, received ${receivedMorning} 午前 and ${receivedEvening} 午後`;
  }
}

function auditJapaneseText(
  sourceValue,
  translatedValue,
  allowInvariant = false,
  allowLatin = false,
) {
  if (
    allowInvariant ||
    (sourceValue === translatedValue &&
      approvedInvariantTextValues.has(sourceValue))
  ) {
    return;
  }

  if (!/\p{L}/u.test(sourceValue) && !/\p{L}/u.test(translatedValue)) {
    return;
  }

  if (sourceValue === translatedValue) {
    return "must be translated or explicitly allowlisted";
  }

  if (!japaneseScriptPattern.test(translatedValue)) {
    return "must contain Japanese text";
  }

  if (!allowLatin && latinLetterPattern.test(translatedValue)) {
    const unapprovedText = unapprovedJapaneseLatinText(translatedValue);
    if (unapprovedText) {
      return `contains unapproved Latin text ${JSON.stringify(unapprovedText)}`;
    }
  }
}

export function auditMessages(
  source,
  translation,
  { sourceLocale = "en", translationLocale = "ja" } = {},
) {
  const sourceResult = collectMessages(source, sourceLocale);
  const translationResult = collectMessages(translation, translationLocale);
  const errors = [...sourceResult.errors, ...translationResult.errors];
  const sourcePaths = [...sourceResult.messages.keys()].sort();
  const translationPaths = new Set(translationResult.messages.keys());

  for (const path of sourcePaths) {
    if (!translationPaths.has(path)) {
      errors.push(`${translationLocale}:${path} is missing`);
    }
  }

  for (const path of [...translationPaths].sort()) {
    if (!sourceResult.messages.has(path)) {
      errors.push(`${translationLocale}:${path} has no ${sourceLocale} counterpart`);
    }
  }

  for (const path of sourcePaths) {
    const sourceMessage = sourceResult.messages.get(path);
    const translatedMessage = translationResult.messages.get(path);

    if (sourceMessage.trim().length === 0) {
      errors.push(`${sourceLocale}:${path} must not be blank`);
    }

    if (translatedMessage === undefined) {
      continue;
    }

    if (translatedMessage.trim().length === 0) {
      errors.push(`${translationLocale}:${path} must not be blank`);
    }

    const sourceAst = parseMessage(sourceMessage, sourceLocale, path);
    const translationAst = parseMessage(
      translatedMessage,
      translationLocale,
      path,
    );

    if (sourceAst.error) {
      errors.push(sourceAst.error);
    }
    if (translationAst.error) {
      errors.push(translationAst.error);
    }

    if (sourceAst.ast && translationAst.ast) {
      const sourceLiteral = messageLiteralText(sourceAst.ast);
      const translationLiteral = messageLiteralText(translationAst.ast);
      const japaneseTextError = auditJapaneseText(
        sourceLiteral,
        translationLiteral,
      );
      if (japaneseTextError) {
        errors.push(`${translationLocale}:${path} ${japaneseTextError}`);
      }

      const dayPeriodError = auditJapaneseDayPeriods(
        sourceLiteral,
        translationLiteral,
      );
      if (dayPeriodError) {
        errors.push(`${translationLocale}:${path} ${dayPeriodError}`);
      }

      const comparison = isStructurallySame(sourceAst.ast, translationAst.ast);
      if (!comparison.success) {
        const detail = comparison.error?.message;
        errors.push(
          `${translationLocale}:${path} changes the ICU structure${detail ? `: ${detail}` : ""}`,
        );
      }
    }
  }

  return { errors, messageCount: sourcePaths.length };
}

const invariantContentFields = new Set([
  "brandName",
  "date",
  "email",
  "href",
  "id",
  "icon",
  "image",
  "imageKey",
  "linkedin",
  "phone",
  "slug",
  "type",
  "url",
  "venueKey",
]);

const invariantContentPathPatterns = new Map([
  [
    "about",
    [/^<root>\.(?:directors|team)\.items\[\d+\]\.name$/],
  ],
  [
    "contact",
    [
      /^<root>\.directories\.serviceApartments\.items\[\d+\]\.contactName$/,
    ],
  ],
  [
    "hospitality-services",
    [/^<root>\.contacts\.[^.]+\.name$/],
  ],
  [
    "partner",
    [/^<root>\.leadership\.items\[\d+\]\.name$/],
  ],
  [
    "restaurants-banquet",
    [/^<root>\.testimonials\.items\[\d+\]\.name$/],
  ],
  [
    "whistleblower-policy",
    [/^<root>\.reporting\.contactName$/],
  ],
]);

const japaneseLatinContentPathPatterns = new Map([
  [
    "property-listings",
    [
      /^<root>\.(?:hotels|serviceApartments)\.listings\.[^.]+\.(?:title|accessibleName)$/,
    ],
  ],
]);

const protectedContentTokens = [
  ["placeholders", /\{[^{}]+\}/g],
  ["URLs", /https?:\/\/[^\s<>\"]+/g],
  ["email addresses", /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi],
  ["domains", /\bwww\.[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+\b/gi],
  ["numbers", /\d+(?:[.,:]\d+)*/g],
];

function tokensFor(value, pattern) {
  return (value.match(pattern) ?? []).toSorted();
}

function contentType(value) {
  if (Array.isArray(value)) {
    return "array";
  }

  if (value === null) {
    return "null";
  }

  return typeof value;
}

export function auditLocalizedContent(
  source,
  translation,
  {
    invariantPathPatterns = [],
    japaneseLatinPathPatterns = [],
    sourceLocale = "en",
    translationLocale = "ja",
  } = {},
) {
  const errors = [];
  let valueCount = 0;

  function visit(sourceValue, translatedValue, path) {
    const sourceValueType = contentType(sourceValue);
    const translatedValueType = contentType(translatedValue);

    if (sourceValueType !== translatedValueType) {
      errors.push(
        `${translationLocale}:${path} must be ${sourceValueType}, not ${translatedValueType}`,
      );
      return;
    }

    if (sourceValueType === "array") {
      if (sourceValue.length !== translatedValue.length) {
        errors.push(
          `${translationLocale}:${path} must contain ${sourceValue.length} items, not ${translatedValue.length}`,
        );
      }

      const comparableLength = Math.min(
        sourceValue.length,
        translatedValue.length,
      );
      for (let index = 0; index < comparableLength; index += 1) {
        visit(sourceValue[index], translatedValue[index], `${path}[${index}]`);
      }
      return;
    }

    if (sourceValueType === "object") {
      const sourceKeys = Object.keys(sourceValue).sort();
      const translatedKeys = new Set(Object.keys(translatedValue));

      for (const key of sourceKeys) {
        const childPath = path ? `${path}.${key}` : key;
        if (!translatedKeys.has(key)) {
          errors.push(`${translationLocale}:${childPath} is missing`);
          continue;
        }
        visit(sourceValue[key], translatedValue[key], childPath);
      }

      for (const key of [...translatedKeys].sort()) {
        if (!(key in sourceValue)) {
          const childPath = path ? `${path}.${key}` : key;
          errors.push(
            `${translationLocale}:${childPath} has no ${sourceLocale} counterpart`,
          );
        }
      }
      return;
    }

    valueCount += 1;

    if (sourceValueType === "string") {
      if (sourceValue.trim().length === 0) {
        errors.push(`${sourceLocale}:${path} must not be blank`);
      }
      if (translatedValue.trim().length === 0) {
        errors.push(`${translationLocale}:${path} must not be blank`);
      }

      for (const [label, pattern] of protectedContentTokens) {
        const sourceTokens = tokensFor(sourceValue, pattern);
        const translatedTokens = tokensFor(translatedValue, pattern);
        if (JSON.stringify(sourceTokens) !== JSON.stringify(translatedTokens)) {
          errors.push(
            `${translationLocale}:${path} changes ${label}: expected ${JSON.stringify(sourceTokens)}, received ${JSON.stringify(translatedTokens)}`,
          );
        }
      }

      const field = path.split(".").at(-1)?.replace(/\[\d+\]$/, "");
      const invariantField = Boolean(
        field && invariantContentFields.has(field),
      );
      const invariantPath = invariantPathPatterns.some((pattern) =>
        pattern.test(path),
      );
      const invariantValue =
        invariantField ||
        invariantPath ||
        /^https?:\/\/\S+$/.test(sourceValue);
      const allowJapaneseLatin = japaneseLatinPathPatterns.some((pattern) =>
        pattern.test(path),
      );
      if (invariantValue && sourceValue !== translatedValue) {
        errors.push(`${translationLocale}:${path} must match the invariant English value`);
      }

      const japaneseTextError = auditJapaneseText(
        sourceValue,
        translatedValue,
        invariantValue,
        allowJapaneseLatin,
      );
      if (japaneseTextError) {
        errors.push(`${translationLocale}:${path} ${japaneseTextError}`);
      }

      if (!invariantValue) {
        const dayPeriodError = auditJapaneseDayPeriods(
          sourceValue,
          translatedValue,
        );
        if (dayPeriodError) {
          errors.push(`${translationLocale}:${path} ${dayPeriodError}`);
        }
      }
      return;
    }

    if (sourceValue !== translatedValue) {
      errors.push(`${translationLocale}:${path} must match the English value`);
    }
  }

  visit(source, translation, "<root>");
  return { errors, valueCount };
}

async function readJson(path) {
  return JSON.parse(await readFile(path, "utf8"));
}

async function listJsonFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listJsonFiles(path)));
    } else if (entry.isFile() && entry.name.endsWith(".json")) {
      files.push(path);
    }
  }
  return files;
}

async function auditContentFiles(contentRoot) {
  const files = await listJsonFiles(contentRoot);
  const localeFiles = files.filter((path) => /\/(en|ja)\.json$/.test(path));
  const directories = new Set(localeFiles.map((path) => dirname(path)));
  const errors = [];
  let pairCount = 0;
  let valueCount = 0;

  for (const directory of [...directories].sort()) {
    const englishPath = resolve(directory, "en.json");
    const japanesePath = resolve(directory, "ja.json");
    const englishExists = localeFiles.includes(englishPath);
    const japaneseExists = localeFiles.includes(japanesePath);
    const label = relative(contentRoot, directory) || "<root>";

    if (!englishExists || !japaneseExists) {
      errors.push(`${label} must contain both en.json and ja.json`);
      continue;
    }

    const [english, japanese] = await Promise.all([
      readJson(englishPath),
      readJson(japanesePath),
    ]);
    const result = auditLocalizedContent(english, japanese, {
      invariantPathPatterns: invariantContentPathPatterns.get(label) ?? [],
      japaneseLatinPathPatterns:
        japaneseLatinContentPathPatterns.get(label) ?? [],
    });
    errors.push(...result.errors.map((error) => `${label}:${error}`));
    pairCount += 1;
    valueCount += result.valueCount;
  }

  return { errors, pairCount, valueCount };
}

async function main() {
  const [english, japanese, sourceResult] = await Promise.all([
    readJson(resolve("messages/en.json")),
    readJson(resolve("messages/ja.json")),
    auditLocalizedSourceFiles(),
  ]);
  const result = auditMessages(english, japanese);
  const contentResult = await auditContentFiles(resolve("src/content"));
  result.errors.push(...contentResult.errors, ...sourceResult.errors);

  if (result.errors.length > 0) {
    console.error("Locale audit failed:");
    for (const error of result.errors) {
      console.error(`- ${error}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `Locale audit passed: ${result.messageCount} messages, ${contentResult.valueCount} content values across ${contentResult.pairCount} content pair, and ${sourceResult.fileCount} localized source files match.`,
  );
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  await main();
}
