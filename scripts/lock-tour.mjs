// Encrypts the /work/yoke-seo tour screens so only people with the password can see them.
// The repo is public, so the plain screenshots never ship: they stay in .tour-src/ (git-ignored), and the site gets
// AES-GCM copies in public/yoke-seo/locked/ that the visitor's browser decrypts with the password (LockedWalkthrough).
// Run: node --env-file=.env.local scripts/lock-tour.mjs   (re-run after changing TOUR_PASSWORD or a screen)
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

const password = process.env.TOUR_PASSWORD;
if (!password) throw new Error("Set TOUR_PASSWORD in .env.local");
const ITER = 600_000;
const { subtle } = globalThis.crypto;
const salt = crypto.getRandomValues(new Uint8Array(16));
const base = await subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
const key = await subtle.deriveKey({ name: "PBKDF2", salt, iterations: ITER, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);

const seal = async (bytes) => {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await subtle.encrypt({ name: "AES-GCM", iv }, key, bytes));
  const out = new Uint8Array(12 + ct.length);
  out.set(iv);
  out.set(ct, 12);
  return out;
};

mkdirSync("public/yoke-seo/locked", { recursive: true });
const files = readdirSync(".tour-src").filter((f) => f.endsWith(".jpg"));
for (const f of files) writeFileSync(`public/yoke-seo/locked/${f.replace(/\.jpg$/, ".bin")}`, await seal(readFileSync(`.tour-src/${f}`)));
const b64 = (u) => Buffer.from(u).toString("base64");
writeFileSync("public/yoke-seo/locked/meta.json", JSON.stringify({ salt: b64(salt), iter: ITER, check: b64(await seal(new TextEncoder().encode("ok"))) }));

// Self-check: everything decrypts back to the original bytes.
for (const f of files) {
  const enc = readFileSync(`public/yoke-seo/locked/${f.replace(/\.jpg$/, ".bin")}`);
  const dec = Buffer.from(await subtle.decrypt({ name: "AES-GCM", iv: enc.subarray(0, 12) }, key, enc.subarray(12)));
  if (!dec.equals(readFileSync(`.tour-src/${f}`))) throw new Error(`round-trip failed: ${f}`);
}
console.log(`Locked ${files.length} screens (round-trip checked).`);
