// read-write.js
const fsp = require("node:fs/promises");
async function main() {
// write: creates the file, or REPLACES it if it exists
await fsp.writeFile("notes.txt", "First line\n");
// append: adds to the end
await fsp.appendFile("notes.txt", "Second line\n");
await fsp.appendFile("notes.txt", "Third line\n");
// read
const text = await fsp.readFile("notes.txt", "utf8");
console.log(text);
// split into lines
const lines = text.split("\n").filter((line) => line !== "");
console.log("Number of lines:", lines.length); // 3
}
main().catch((err) => console.log("Error:", err.message));
