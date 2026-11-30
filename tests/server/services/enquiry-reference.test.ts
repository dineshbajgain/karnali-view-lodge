import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { generateReference } from "@/server/helpers";
import { createEnquiry } from "@/server/services/enquiries";
import { createTestDatabase, insertEnquiry, type TestDatabase } from "../../helpers/db";
import { buildEnquiryInput, FIXED_NOW } from "../../helpers/fixtures";

vi.mock("@/server/helpers", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/server/helpers")>();
  return { ...actual, generateReference: vi.fn(actual.generateReference) };
});

let testDb: TestDatabase;

beforeAll(async () => {
  testDb = await createTestDatabase();
});
beforeEach(async () => {
  vi.mocked(generateReference).mockClear();
  await testDb.reset();
  await insertEnquiry(testDb.db, { reference: "KV-AAAAAA" });
});
afterAll(() => testDb.close());

describe("enquiry references", () => {
  it("retries with a new code when one is already taken", async () => {
    vi.mocked(generateReference)
      .mockReturnValueOnce("KV-AAAAAA")
      .mockReturnValueOnce("KV-BBBBBB");

    const enquiry = await createEnquiry(testDb.db, buildEnquiryInput(), FIXED_NOW);
    expect(enquiry.reference).toBe("KV-BBBBBB");
  });

  it("gives up after the maximum number of attempts", async () => {
    vi.mocked(generateReference).mockReturnValue("KV-AAAAAA");

    await expect(createEnquiry(testDb.db, buildEnquiryInput(), FIXED_NOW)).rejects.toThrow(
      "Could not allocate a unique enquiry reference"
    );
    expect(generateReference).toHaveBeenCalledTimes(5);
  });
});
