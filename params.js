const http = require("node:http");
const users = { 1: "Ali", 2: "Sara", 3: "Omar" };
http.createServer((req, res) => {
        const url = new URL(req.url, "http://localhost"); //http://localhost:3000/users/2
        console.log(url)
        const parts = url.pathname.split("/").filter(Boolean); //    /user/2 ['user', '2'] 
        console.log("Part", parts) 
        if (parts[0] == "users" && parts[1]) {
            const name = users[parts[1]]; // user[2]
            if (!name) { 
                res.statusCode = 404; 
                return res.end("No such user found"); 
            }
            res.setHeader("Content-Type", "application/json");
            return res.end(JSON.stringify({ id: parts[1], name })); // {"id": "2", "name": "Sara"}
        }   
    res.statusCode = 404;
    res.end("Not found");   
}).listen(3000);