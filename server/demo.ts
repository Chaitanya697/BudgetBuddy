import pg from "pg";
import { hashPassword } from "./auth";
import { log } from "./vite";

export const DEMO_USERNAME = "demo";
export const DEMO_PASSWORD = "demo1234";

// [type, category, amount, days ago, note]
const SAMPLE: [string, string, number, number, string][] = [
  ["income", "salary", 52000, 2, "Monthly salary"],
  ["income", "freelance", 8500, 12, "Landing page for a client"],
  ["expense", "housing", 14000, 3, "Rent"],
  ["expense", "food", 2350, 4, "Groceries"],
  ["expense", "transportation", 1200, 6, "Metro card + cabs"],
  ["expense", "utilities", 1850, 8, "Electricity and internet"],
  ["expense", "entertainment", 899, 10, "Movie night"],
  ["expense", "food", 1460, 14, "Dinner with friends"],
  ["expense", "education", 3499, 18, "Online course"],
  ["expense", "shopping", 2799, 21, "Running shoes"],
  ["income", "salary", 52000, 32, "Monthly salary"],
  ["expense", "housing", 14000, 33, "Rent"],
  ["expense", "food", 5120, 38, "Groceries"],
  ["expense", "healthcare", 1100, 41, "Pharmacy"],
  ["expense", "transportation", 1650, 45, "Fuel"],
  ["income", "investments", 2400, 50, "Mutual fund dividend"],
  ["income", "salary", 50000, 62, "Monthly salary"],
  ["expense", "housing", 14000, 63, "Rent"],
  ["expense", "food", 4780, 68, "Groceries"],
  ["expense", "personal", 1300, 72, "Haircut and toiletries"],
  ["expense", "utilities", 1760, 75, "Electricity and internet"],
];

/** Create the public demo account and reset its data to the sample set. Runs at startup when DEMO_ACCOUNT=true. */
export async function seedDemoAccount() {
  if (process.env.DEMO_ACCOUNT !== "true") return;
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    let { rows } = await client.query("SELECT id FROM users WHERE username = $1", [DEMO_USERNAME]);
    if (!rows.length) {
      ({ rows } = await client.query(
        "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id",
        [DEMO_USERNAME, await hashPassword(DEMO_PASSWORD)],
      ));
    }
    const userId = rows[0].id;
    await client.query("DELETE FROM transactions WHERE user_id = $1", [userId]);
    for (const [type, category, amount, daysAgo, note] of SAMPLE) {
      await client.query(
        "INSERT INTO transactions (amount, type, category, date, note, user_id) VALUES ($1, $2, $3, NOW() - make_interval(days => $4), $5, $6)",
        [amount, type, category, daysAgo, note, userId],
      );
    }
    log(`demo account ready (${SAMPLE.length} sample transactions)`);
  } finally {
    await client.end();
  }
}
