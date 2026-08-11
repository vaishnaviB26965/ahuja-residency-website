import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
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

async function readJson(path) {
  return JSON.parse(await readFile(path, "utf8"));
}

async function main() {
  const [english, japanese] = await Promise.all([
    readJson(resolve("messages/en.json")),
    readJson(resolve("messages/ja.json")),
  ]);
  const result = auditMessages(english, japanese);

  if (result.errors.length > 0) {
    console.error("Locale audit failed:");
    for (const error of result.errors) {
      console.error(`- ${error}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `Locale audit passed: ${result.messageCount} English/Japanese messages match.`,
  );
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  await main();
}
