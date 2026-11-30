/** Returns what `fn` throws, for asserting on error details. Fails the test if nothing is thrown. */
export function catchError(fn: () => unknown): unknown {
  try {
    fn();
  } catch (error) {
    return error;
  }
  throw new Error("Expected the function to throw");
}
