import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ALARM_TEXT =
  "Morning! I already told the coffee machine and the sun you're up. Now make me look honest.";

function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`Line must be 1-140 characters, got ${line.length}.`);
  }
  if (!line.endsWith(".")) {
    throw new Error("Line must end with a period.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line of text.");
  }
}

function writeEntry(line: string, outputPath: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${line}\n`, "utf8");
}

function main(): void {
  validateLine(ALARM_TEXT);
  writeEntry(ALARM_TEXT, OUTPUT_PATH);
  console.log(ALARM_TEXT);
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write alarm clock entry: ${message}`);
  process.exitCode = 1;
}
