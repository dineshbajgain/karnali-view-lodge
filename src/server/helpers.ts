import { randomInt } from "node:crypto";
import {
  REFERENCE_ALPHABET,
  REFERENCE_LENGTH,
  REFERENCE_PREFIX,
} from "@/server/constants";

/** Short, unambiguous code (no 0/O or 1/I) a guest can read out over the phone, e.g. "KV-7HQ2MX". */
export function generateReference(
  random: (max: number) => number = randomInt
): string {
  let code = "";
  for (let index = 0; index < REFERENCE_LENGTH; index += 1) {
    code += REFERENCE_ALPHABET[random(REFERENCE_ALPHABET.length)];
  }
  return `${REFERENCE_PREFIX}${code}`;
}

export function escapeLikePattern(value: string): string {
  return value.replace(/[\\%_]/g, "\\$&");
}

export function getFormString(formData: FormData, key: string): string | undefined {
  const value = formData.get(key);
  return typeof value === "string" ? value : undefined;
}
