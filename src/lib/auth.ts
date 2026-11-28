export const STAFF_SESSION_KEY = "ts-swift-staff-session";

const ANSWER_HASHES = [
  "4d4a00a78894c8ed6aae5b0557dd5d21a0f73fbe0bf4770bfa5432091b1cc5ec",
  "975e6876c7f1b6c0a63937f62aac6c7613e3f8132eff318e91a868f7975cf74f",
  "88d04afeb002e83e8cb029b92c2cf3d446b6168af2aadcf35333a2b098e1846a",
] as const;

export function normalizeAnswer(value: string): string {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

async function sha256(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(normalizeAnswer(value));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function verifyStaffAnswers(answers: readonly string[], failedAttempts: number): Promise<boolean> {
  if (answers.length !== ANSWER_HASHES.length) return false;
  const hashes = await Promise.all(answers.map(sha256));
  const correct = hashes.every((hash, index) => hash === ANSWER_HASHES[index]);
  if (!correct) {
    const delay = Math.min(800 + Math.max(failedAttempts, 0) * 350, 4_000);
    await new Promise((resolve) => window.setTimeout(resolve, delay));
  }
  return correct;
}
