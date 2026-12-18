import path from "node:path";
import { fileURLToPath } from "node:url";

// Current file ka path
const __filename = fileURLToPath(import.meta.url);

// Current folder ka path
const __dirname = path.dirname(__filename);

console.log("File Path:", __filename);
console.log("Folder Path:", __dirname);