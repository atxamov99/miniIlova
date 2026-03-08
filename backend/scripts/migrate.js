import fs from "fs";
import process from "process"
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, "../data/store.json");
const BACKUP_FILE = path.join(__dirname, "../data/store.backup.json");

function migrate() {
  try {
    // Check if store.json exists
    if (!fs.existsSync(DATA_FILE)) {
      console.log("✓ store.json not found. Creating new one...");
      const initialData = {
        products: [],
        sales: [],
        nextProductId: 1,
        nextSaleId: 1,
      };
      fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
      console.log("✓ New store.json created");
      process.exit(0);
    }

    // Read current data
    const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
    console.log(`\nCurrent data:`);
    console.log(`  • Products: ${data.products?.length || 0}`);
    console.log(`  • Sales: ${data.sales?.length || 0}`);

    // Backup file
    if (fs.existsSync(DATA_FILE)) {
      fs.copyFileSync(DATA_FILE, BACKUP_FILE);
      console.log(`✓ Backup created: store.backup.json`);
    }

    // Ensure structure is valid
    if (!data.products) data.products = [];
    if (!data.sales) data.sales = [];
    if (!data.nextProductId) data.nextProductId = Math.max(...data.products.map(p => p.id || 0)) + 1;
    if (!data.nextSaleId) data.nextSaleId = Math.max(...data.sales.map(s => s.id || 0)) + 1;

    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    console.log("\n✓ Data structure verified and ready!");
    process.exit(0);
  } catch (error) {
    console.error("\n✗ Migration error:", error.message);
    process.exit(1);
  }
}

migrate();
