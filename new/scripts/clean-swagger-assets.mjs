import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const swaggerAssets = path.resolve(__dirname, "../dist/assets/swagger-ui");

fs.rmSync(swaggerAssets, { recursive: true, force: true });
