// Binary format: 16-byte salt, 12-byte AES-GCM IV, ciphertext with authentication tag.
// The password is used only to derive a key, never as a URL parameter or storage key.
async function derive(password: string, salt: Uint8Array<ArrayBuffer>) {
  const material = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 1200000, hash: "SHA-256" },
    material, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"],
  );
}

export async function seal(password: string, text: string) {
  if (!password) throw new Error("Missing password");
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await derive(password, salt);
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv }, key, new TextEncoder().encode(text),
  );
  const bytes = new Uint8Array(28 + ciphertext.byteLength);
  bytes.set(salt);
  bytes.set(iv, 16);
  bytes.set(new Uint8Array(ciphertext), 28);
  return bytes;
}

export async function unseal(password: string, bytes: Uint8Array) {
  if (bytes.length < 44) throw new Error("Incomplete file");
  const key = await derive(password, bytes.slice(0, 16));
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: bytes.slice(16, 28) }, key, bytes.slice(28),
  );
  return new TextDecoder().decode(plaintext);
}
