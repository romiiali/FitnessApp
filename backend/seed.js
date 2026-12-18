// Builds db.json from the files in seed/.
//   node seed.js          -> only if db.json does not exist yet (keeps your changes)
//   node seed.js --force  -> always rebuild (npm run reset)
const fs = require("fs");
const path = require("path");

const COLLECTIONS = ["users", "meals", "exercises", "programs", "routines", "workoutLogs", "hydrationLogs", "bodyMetrics"];
const DB_FILE = path.join(__dirname, "db.json");
const force = process.argv.includes("--force");

// Local YYYY-MM-DD, same rule as frontend/src/utils/date.js (toISOString would use UTC).
function daysAgo(n) {
  const date = new Date();
  date.setDate(date.getDate() - n);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

if (fs.existsSync(DB_FILE) && !force) {
  console.log("db.json already exists. Run `npm run reset` to rebuild it.");
  process.exit(0);
}

const db = {};
for (const name of COLLECTIONS) {
  const file = path.join(__dirname, "seed", `${name}.js`);
  // A teammate's collection that has no seed file yet starts as an empty list.
  db[name] = fs.existsSync(file) ? require(file)(daysAgo) : [];
}

fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
const counts = COLLECTIONS.map((name) => `${name}: ${db[name].length}`).join(", ");
console.log(`db.json written (${counts})`);
