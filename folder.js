const fsp = require("node:fs/promises");

async function main() {
    // create a folder (and parents). recursive = like "mkdir -p"
    await fsp.mkdir("data/New Folder", { recursive: true });
    // create some files inside
    await fsp.writeFile("data/New Folder/jan.txt", "January report");
    await fsp.writeFile("data/New Folder/feb.txt", "February report");
    // list what's inside a folder
    const names = await fsp.readdir("data/New Folder");
    console.log(names); // ['feb.txt', 'jan.txt']
    // list with type info: is it a file or a folder?
    const entries = await fsp.readdir("data/New Folder", { withFileTypes: true });
    for (const e of entries) {
        console.log("Entry : ", e, e.isDirectory())
        console.log(e.name, e.isDirectory() ? "(folder)" : "(file)");
    }

    // delete a folder and everything in it (careful!)
    await fsp.rm("data/New Folder", { recursive: true, force: true });
}

main();