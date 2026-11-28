// server.js
const http = require("node:http");
const server = http.createServer((req, res) => {
// this function runs for EVERY request
    console.log("Someone asked for:", req.method, req.url);
    res.statusCode = 200; // "OK"
    res.setHeader("Content-Type", "text/plain"); // "I'm sending plain text"
    res.end("Hello from my Node server!"); // send the body and finish
});
server.listen(3000, () => {
console.log("Server running at http://localhost:3000");
});