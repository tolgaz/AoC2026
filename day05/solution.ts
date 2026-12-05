import * as fs from "node:fs";
import * as path from "node:path";
import { BaseN } from "js-combinatorics";

export function readInput(filename: string): string[] {
  const filepath = path.join(__dirname, filename);
  return fs
    .readFileSync(filepath, "utf-8")
    .trim()
    .replace(/[\[\]]/g, "")
    .split(" ");
}

function append(displayNumber: number, newNumber: number): number {
  if (displayNumber === 0) return newNumber;

  return Number([displayNumber].concat(newNumber).join(""));
}

function multiply(displayNumber: number, newNumber: number): number {
  return displayNumber * newNumber;
}

function divide(displayNumber: number, newNumber: number): number {
  return Math.floor(displayNumber / newNumber);
}

function replace(
  displayNumber: number,
  toReplace: number,
  replaceWith: number,
): number {
  return Number(
    String(displayNumber).replaceAll(String(toReplace), String(replaceWith)),
  );
}

function octal(displayNumber: number): number {
  return Number(displayNumber.toString(8));
}

function backspace(displayNumber: number): number {
  if (displayNumber < 10) return 0;

  const stringNumber = String(displayNumber);
  return Number(stringNumber.slice(0, stringNumber.length - 1));
}

function getStartSymbols(parsed: string[]): (string | number)[] {
  let legalStartButtons: (number | string)[] = [];

  parsed.forEach((button) => {
    if (!Number.isNaN(Number(button))) {
      legalStartButtons = legalStartButtons.concat(Number(button));
    } else if (button.startsWith("0->")) {
      legalStartButtons = legalStartButtons.concat(button);
    }
  });

  return legalStartButtons;
}

export function solvePart1(parsed: string[]): number {
  const legalStartButtons = getStartSymbols(parsed);

  const numberMap = new Map();
  const pairs = [...new BaseN(Array(parsed.length).keys(), 2)];

  legalStartButtons.forEach((startButton) => {
    let { displayValue, nPresses } = applyButton({
      displayValue: 0,
      button: startButton as string,
      nPresses: 0,
    });

    const startButtonStartValue = displayValue;
    const startButtonNPresses = nPresses;
    pairs.forEach((iteration: number[]) => {
      displayValue = startButtonStartValue;
      nPresses = startButtonNPresses;

      iteration.forEach((buttonIndex) => {
        const ret = applyButton({
          displayValue,
          button: parsed[buttonIndex],
          nPresses,
        });

        displayValue = ret.displayValue;
        nPresses = ret.nPresses;
      });

      numberMap.set(displayValue, true);
    });
  });

  return Array.from(numberMap.keys()).reduce((acc, curr) => acc + curr, 0);
}

function applyButton({
  displayValue,
  button,
  nPresses = 0,
}: {
  displayValue: number;
  button: string;
  nPresses?: number;
}): {
  displayValue: number;
  nPresses: number;
} {
  const numberValue = Number(button);
  let newDisplayValue = 0;

  if (!Number.isNaN(numberValue)) {
    newDisplayValue = append(displayValue, numberValue);
  } else if (button.startsWith("*")) {
    const numberToUse = Number(button.slice(1));
    newDisplayValue = multiply(displayValue, numberToUse);
  } else if (button.startsWith("/")) {
    const numberToUse = Number(button.slice(1));
    newDisplayValue = divide(displayValue, numberToUse);
  } else if (button.includes("->")) {
    const [a, b] = button.replace("->", " ").split(" ").map(Number);
    newDisplayValue = replace(displayValue, a, b);
  } else if (button === "oct") {
    newDisplayValue = octal(displayValue);
  } else if (button === "bksp") {
    newDisplayValue = backspace(displayValue);
  } else {
    console.log("HOW ARE WE HERE???? ", { displayValue, button, nPresses });
    throw new Error("LOL");
  }

  return {
    displayValue: newDisplayValue,
    nPresses: nPresses + 1,
  };
}

export function solvePart2(parsed: string[]): number {
  const allNumbers = new Set<number>();

  function recursive(parsed: string[], displayValue: number) {
    for (const button of parsed) {
      const { displayValue: newValue } = applyButton({
        displayValue,
        button,
      });

      if (newValue >= 10000) continue;

      if (allNumbers.has(newValue)) continue;

      allNumbers.add(newValue);
      recursive(parsed, newValue);
    }
  }

  recursive(parsed, 0);

  return Array.from(allNumbers.keys()).reduce((acc, curr) => acc + curr, 0);
}

function main() {
  const lines = readInput(process.argv[2] ?? "input.txt");

  console.log(`\nPart 1: ${solvePart1(lines)}`);
  console.log(`\nPart 2: ${solvePart2(lines)}`);
}

if (require.main === module) {
  main();
}
