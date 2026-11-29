import { disconnect, reset } from "../services/stylistAccess.js";
import stylists from "../data/stylists.js";

try {
  await reset();
  console.log(`Reset database and added ${stylists.length} sample stylists.`);
} catch (error) {
  console.error("Could not reset the stylist database:", error);
  process.exitCode = 1;
} finally {
  await disconnect();
}
