
import express from "express";

const server = express();

// About route
server.get("/about", (req, res) => {
    res.send("Hello, this is my Express server");
});

// Home route
server.get("/", (req, res) => {
    res.json({
        message: "Hello, this is my name",
        name: "Ravi Kumar"
    });
});

// Start server
server.listen(3000, () => {
    console.log("My server is running on port 3000");
});
