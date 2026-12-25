
const http = require("http");

const server = http.createServer((req, res) => {

    let body = "";

    req.on("data", (chunk) => {
        console.log("Data received");

        body += chunk.toString();
    });

    req.on("end", () => {

        console.log("Final Data:", body);

        res.end("Data received successfully");
    });

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
