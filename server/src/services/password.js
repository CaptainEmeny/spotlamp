import { randomBytes, scrypt as scryptCallback, timingSafeEqual} from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = await scrypt(password, salt, 64);

  return `scrypt$${salt}$${derivedKey.toString("hex")}`;
}

export async function verifyPassword(password, storedHash) {
  // Extract the algorithm, salt, and hash
  if (typeof storedHash !== "string") return false;
  const parts = storedHash.split("$");

  if (parts.length !== 3) return false;
  const [algorithm, salt, hash] = parts;

  if (algorithm !== "scrypt") return false;

  // Validate the stored hash format
  if (!/^[0-9a-f]{128}$/i.test(hash)) return false;
  if (!/^[0-9a-f]{32}$/i.test(salt)) return false;


   // Hash the entered password using the original salt
  const derivedKey = await scrypt(password, salt, 64);

  // Convert the stored hash into a Buffer
  const storedKey = Buffer.from(hash, "hex");

  // Securely compare both hashes
  return timingSafeEqual(derivedKey, storedKey);
}