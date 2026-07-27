export const FORBIDDEN_SECTIONS = ["License", "Contributing", "__preamble__"];

const HALLUCINATION_PHRASES = [
  "as an AI language model",
  "as an AI",
  "[your",
  "TODO:",
  "PLACEHOLDER",
  "please note that",
  "I cannot",
  "I don't have",
  "I do not have",
  "note that I",
  "[insert",
  "[add your",
  "<your",
];

export function validatePatches({
  originalSections,
  originalHashes,
  patches,
  affectedKeys,
}) {
  if (!patches || typeof patches !== "object" || Array.isArray(patches)) {
    return {
      decision: "retry",
      reason: "patches is not a valid object",
      details: null,
    };
  }

  const patchKeys = Object.keys(patches);
  const originalKeys = new Set(Object.keys(originalSections));

  for (const key of patchKeys) {
    if (FORBIDDEN_SECTIONS.includes(key)) {
      return {
        decision: "retry",
        reason: `Forbidden section modified: "${key}"`,
        details: { section: key },
      };
    }
  }

  for (const key of patchKeys) {
    if (!originalKeys.has(key)) {
      return {
        decision: "retry",
        reason: `Model invented new section key: "${key}"`,
        details: { section: key },
      };
    }
  }

  for (const key of patchKeys) {
    const content = patches[key];
    if (typeof content === "string") {
      const lower = content.toLowerCase();
      for (const phrase of HALLUCINATION_PHRASES) {
        if (lower.includes(phrase.toLowerCase())) {
          return {
            decision: "retry",
            reason: `Hallucination phrase detected in section "${key}": "${phrase}"`,
            details: { section: key, phrase },
          };
        }
      }
    }
  }

  return {
    decision: "commit",
    reason: "All validation checks passed",
    details: null,
  };
}
