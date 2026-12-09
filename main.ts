// Describe Your Cat in One Line — entry program.
//
// The whole cat has to fit in a single line of at most 200 characters,
// so the line below leans on one exact, lived detail rather than any
// general claim about cats: six years of pillow occupation, and an
// owner who has learned to be grateful for the corner.
// The corner, for the record, is roughly one ear wide.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

interface Portrait {
  subject: string;
  detail: string;
  destination: string;
  ceiling: number;
}

const portrait: Portrait = {
  subject: "the cat who owns the pillow",
  detail:
    "For six years my cat has slept in the middle of my pillow; I take the corner he leaves me and thank him for the space.",
  destination: "/output/entry.txt",
  ceiling: 200,
};

function validate(candidate: string, ceiling: number): string[] {
  const complaints: string[] = [];
  if (candidate.trim().length === 0) {
    complaints.push("the line is blank");
  }
  if (candidate.length > ceiling) {
    complaints.push(
      `the line runs ${candidate.length} characters, over the ${ceiling} allowed`,
    );
  }
  if (/[\r\n]/.test(candidate)) {
    complaints.push("the line must stay on one line");
  }
  return complaints;
}

async function publish(text: string, destination: string): Promise<void> {
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, text, "utf8");
}

async function main(): Promise<void> {
  const complaints = validate(portrait.detail, portrait.ceiling);
  if (complaints.length > 0) {
    for (const complaint of complaints) {
      console.error(`refusing to write entry: ${complaint}`);
    }
    process.exitCode = 1;
    return;
  }
  await publish(portrait.detail, portrait.destination);
  console.log(
    `wrote ${portrait.detail.length} characters about ${portrait.subject} to ${portrait.destination}`,
  );
}

main();
