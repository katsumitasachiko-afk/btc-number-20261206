import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const bytes = readFileSync(new URL("./call.txt", import.meta.url));
  const text = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(bytes);
  const call = text.slice(0, -1);

  if (!text.endsWith("\n") || text.endsWith("\n\n")) {
    throw new Error("call.txt must end with exactly one LF.");
  }
  if (call.trim().length === 0) {
    throw new Error("call.txt must contain a nonempty forecast.");
  }
  if ([...text].length > 280) {
    throw new Error("call.txt exceeds 280 Unicode code points, including its LF.");
  }
  if (/[\p{Cc}\p{Cf}\u2028\u2029]/u.test(call)) {
    throw new Error("call.txt contains a control, format, or line-separator character.");
  }
  if (!/\$(?:[1-9]\d{0,2}(?:,\d{3})+|[1-9]\d*)(?:\.\d+)?(?=[^\d,]|$)/u.test(call)) {
    throw new Error("call.txt must include a positive USD price prefixed with $.");
  }
  // Decimal points within prices and percentages are part of the sentence.
  if (!/\p{L}.*[.!?]$/u.test(call)) {
    throw new Error("call.txt must include a sentence ending in '.', '!', or '?'.");
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0) {
      throw new Error("MAKEFUN_OUTPUT_DIR is empty; supply an existing directory.");
    }
    if (!statSync(outputDirectory, { throwIfNoEntry: false })?.isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }
    const outputPath = join(outputDirectory, "entry.txt");
    writeFileSync(outputPath, bytes, { mode: 0o644 });
    // Explicit chmod also handles restrictive umasks and existing private files.
    chmodSync(outputPath, 0o644);
  }

  process.stdout.write(bytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the Bitcoin call: ${detail}\n`);
  process.exitCode = 1;
}
