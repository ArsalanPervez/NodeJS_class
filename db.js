// db.js
const fsp = require("node:fs/promises");
async function readJSON(file) {
    try {
        const text = await fsp.readFile(file, "utf8");
        return JSON.parse(text);
    } catch (err) {
        if (err.code === "ENOENT") return []; // file not found → start with empty list
        throw err;
    }
}

async function writeJSON(file, data) {
    await fsp.writeFile(file, JSON.stringify(data, null, 2)); // 2 = pretty indent
}
async function main() {
    const users = await readJSON("users.json");
    users.push({ id: users.length + 1, name: "Arsalan", joined: new Date().toISOString() });
    await writeJSON("users.json", users);
    console.log("Saved", users.length, "users");
}


main();