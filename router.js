// routes.js
const http = require("node:http");
const server = http.createServer((req, res) => {
const { method, url } = req;
    if (method === "GET" && url === "/") {
        res.setHeader("Content-Type", "text/html");
        res.end("<h1>Home page</h1><a href='/about'>About</a>");
    } else if (method === "GET" && url === "/about") {
            res.setHeader("Content-Type", "text/html");
            res.end("<h1>About us</h1>");
    } else if (method === "GET" && url === "/api/time") {
            res.setHeader("Content-Type", "application/json");
            //res.setHeader("Content-Type", "text/plain");
            // res.end(new Date().toISOString())
            res.end(JSON.stringify({ time: new Date().toISOString() })); // objects must become text
    } else {
            res.statusCode = 404;
            res.end("Page not found");
    }
});

server.listen(8000, () => {
console.log("Server running at http://localhost:8000");
});