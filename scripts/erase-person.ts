import { eraseByEmail } from "../lib/privacy/erase";

/*
 * npm run data:erase -- someone@example.com
 * Owner only, after confirming the request came from that address. Runs against
 * whichever database .env.local points at (db:check-target shows which).
 */
const email = process.argv[2];
if (!email?.includes("@")) {
  console.error("Usage: npm run data:erase -- someone@example.com");
  process.exit(1);
}
console.warn(await eraseByEmail(email));
