// url-demo.js
const u = new URL("https://shop.example.com:8080/products/shoes?color=red&size=42#reviews");
console.log(u.hostname); // shop.example.com
console.log(u.port); // 8080
console.log(u.pathname); // /products/shoes
console.log(u.search); // ?color=red&size=42
console.log(u.hash); // #reviews


// crypto-basics.js
const crypto = require("node:crypto");
// random unique id (great for database ids)
console.log(crypto.randomUUID()); 


console.log(crypto.randomBytes(16).toString("hex"));


// hash: one-way fingerprint of data. Same input → same output. Can't be reversed.
const hash = crypto.createHash("sha256").update("hello").digest("hex");
console.log(hash);
