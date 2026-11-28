// query.js
const http = require("node:http");
http.createServer((req, res) => {
// req.url is only "/search?q=node". We need a full URL to parse it:
const url = new URL(req.url, "http://localhost");
const product = url.searchParams.get("product"); // "Laptop"
const brandName = url.searchParams.get("brand") || "Dell"; // "hp"
if(product){
    res.setHeader("Content-Type", "text/html");
    res.end(`<h1>Home page</h1><p>Product Name: ${product}</p><p>Brand: ${brandName}</p>`);
}
else{
    res.setHeader("Content-Type", "text/html");
    res.end("<h1>Home page</h1><a href='/about'>About</a>");
}
res.end(`You searched for "${q}" on page ${page}`);
}).listen(3000);