const http = require("http");

const server = http.createServer((req, res) => {

    req.on("data", (chunks) => {
        console.log(chunks.toString());
    });

    req.on("end", () => {
        console.log("Request completed");
    });

    if (req.url === "/") {
        return res.end("Welcome Home Page");
    }

    if (req.url === "/about") {
        return res.end("Welcome About Page");
    }

    res.writeHead(404);
    res.end("Page Not Found");

});

server.listen(3000, () => {
    console.log("Server started on port 3000");
});