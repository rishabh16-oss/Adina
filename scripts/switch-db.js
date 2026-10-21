const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const target = (process.argv[2] || "").toLowerCase();

if (target !== "postgres" && target !== "postgresql" && target !== "sqlite") {
  console.log("Usage: node scripts/switch-db.js [postgres|sqlite]");
  console.log("Examples:");
  console.log("  node scripts/switch-db.js postgres   # Switch to PostgreSQL for Neon / Supabase / Production");
  console.log("  node scripts/switch-db.js sqlite     # Switch back to local SQLite (dev.db)");
  process.exit(1);
}

const provider = target === "sqlite" ? "sqlite" : "postgresql";
const schemaPath = path.join(__dirname, "..", "prisma", "schema.prisma");

let schema = fs.readFileSync(schemaPath, "utf8");
schema = schema.replace(/provider\s*=\s*"(sqlite|postgresql)"/g, `provider = "${provider}"`);

fs.writeFileSync(schemaPath, schema, "utf8");
console.log(`\n✅ Updated prisma/schema.prisma provider to: "${provider}"`);

console.log("🔄 Regenerating Prisma client...");
try {
  execSync("npx prisma generate", { stdio: "inherit" });
  console.log("✅ Prisma client regenerated successfully.\n");
} catch (error) {
  console.error("❌ Failed to regenerate Prisma client:", error.message);
}

if (provider === "postgresql") {
  console.log("📌 Important next steps for PostgreSQL:");
  console.log("1. Ensure your .env has a valid PostgreSQL DATABASE_URL, e.g.:");
  console.log('   DATABASE_URL="postgresql://user:pass@ep-xyz.neon.tech/adina_solar?sslmode=require"');
  console.log("2. Push schema to PostgreSQL database:");
  console.log("   npx prisma db push");
  console.log("3. Seed initial data (admin, services, projects):");
  console.log("   npm run db:seed\n");
} else {
  console.log("📌 Switched back to SQLite:");
  console.log('   Ensure DATABASE_URL="file:./dev.db" in .env\n');
}
