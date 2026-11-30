import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";
import { SCRYPT_PARAMS } from "@/server/constants";

const HASH_SCHEME = "scrypt";
const MIN_KEY_BYTES = 32;

let dummyHash: Promise<string> | undefined;

function deriveKey(
  password: string,
  salt: Buffer,
  keyLength: number,
  options: ScryptOptions
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keyLength, options, (error, key) =>
      error ? reject(error) : resolve(key)
    );
  });
}

export async function hashPassword(password: string): Promise<string> {
  const { cost, blockSize, parallelization, keyLength, saltLength } = SCRYPT_PARAMS;
  const salt = randomBytes(saltLength);
  const key = await deriveKey(password, salt, keyLength, {
    N: cost,
    r: blockSize,
    p: parallelization,
  });
  return [
    HASH_SCHEME,
    cost,
    blockSize,
    parallelization,
    salt.toString("base64"),
    key.toString("base64"),
  ].join("$");
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const parsed = parseHash(storedHash);
  if (!parsed) return false;

  const key = await deriveKey(password, parsed.salt, parsed.key.length, parsed.options);
  return timingSafeEqual(key, parsed.key);
}

/** Lets a login for an unknown email cost the same as a real check, so response time doesn't reveal which emails exist. */
export function getDummyPasswordHash(): Promise<string> {
  dummyHash ??= hashPassword(randomBytes(32).toString("hex"));
  return dummyHash;
}

function parseHash(storedHash: string) {
  const [scheme, cost, blockSize, parallelization, salt, key] = storedHash.split("$");
  if (scheme !== HASH_SCHEME || !salt || !key) return null;

  const options = { N: Number(cost), r: Number(blockSize), p: Number(parallelization) };
  const keyBytes = Buffer.from(key, "base64");
  const validOptions = Object.values(options).every(
    (value) => Number.isSafeInteger(value) && value > 0
  );
  if (!validOptions || keyBytes.length < MIN_KEY_BYTES) return null;

  return { options, salt: Buffer.from(salt, "base64"), key: keyBytes };
}
