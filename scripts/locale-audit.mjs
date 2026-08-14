import { readFile, readdir } from "node:fs/promises";
import { dirname, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import {
  isStructurallySame,
  parse,
} from "@formatjs/icu-messageformat-parser";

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

const approvedInvariantTextValues = new Set([
  "Ahuja Rentals",
  "Ahuja Residences",
  "LimeProp Care",
  "Yuhi Hospitality",
]);

const japaneseScriptPattern =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const latinLetterPattern = /[A-Za-z]/;

function auditJapaneseText(sourceValue, translatedValue, allowInvariant = false) {
  if (
    allowInvariant ||
    (sourceValue === translatedValue &&
      approvedInvariantTextValues.has(sourceValue))
  ) {
    return;
  }

  if (sourceValue === translatedValue) {
    return "must be translated or explicitly allowlisted";
  }

  if (
    latinLetterPattern.test(translatedValue) &&
    !japaneseScriptPattern.test(translatedValue)
  ) {
    return "contains unapproved English-only text";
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

    const japaneseTextError = auditJapaneseText(
      sourceMessage,
      translatedMessage,
    );
    if (japaneseTextError) {
      errors.push(`${translationLocale}:${path} ${japaneseTextError}`);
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
  "email",
  "href",
  "id",
  "icon",
  "image",
  "linkedin",
  "name",
  "phone",
  "slug",
  "url",
]);

const protectedContentTokens = [
  ["placeholders", /\{[^{}]+\}/g],
  ["URLs", /https?:\/\/[^\s<>\"]+/g],
  ["email addresses", /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi],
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
  { sourceLocale = "en", translationLocale = "ja" } = {},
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
      if (invariantField && sourceValue !== translatedValue) {
        errors.push(`${translationLocale}:${path} must match the invariant English value`);
      }

      const japaneseTextError = auditJapaneseText(
        sourceValue,
        translatedValue,
        invariantField,
      );
      if (japaneseTextError) {
        errors.push(`${translationLocale}:${path} ${japaneseTextError}`);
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
    const result = auditLocalizedContent(english, japanese);
    errors.push(...result.errors.map((error) => `${label}:${error}`));
    pairCount += 1;
    valueCount += result.valueCount;
  }

  return { errors, pairCount, valueCount };
}

async function main() {
  const [english, japanese] = await Promise.all([
    readJson(resolve("messages/en.json")),
    readJson(resolve("messages/ja.json")),
  ]);
  const result = auditMessages(english, japanese);
  const contentResult = await auditContentFiles(resolve("src/content"));
  result.errors.push(...contentResult.errors);

  if (result.errors.length > 0) {
    console.error("Locale audit failed:");
    for (const error of result.errors) {
      console.error(`- ${error}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `Locale audit passed: ${result.messageCount} messages and ${contentResult.valueCount} content values match across ${contentResult.pairCount} content pair.`,
  );
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  await main();
}
