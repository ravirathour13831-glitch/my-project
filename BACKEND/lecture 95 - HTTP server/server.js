// // import http from "node:http";

// // const server = http.createServer((req, res) => {

// //     console.log("hii");

// //     // res.end("Hello Ravi!");
// //     // console.log(req.headers);
// //     // console.log(res)
// //     console.log(res)


// // });

// const http = require("http");

// const server = http.createServer((req, res) => {

//     if (req.url === "/") {

//         res.statusCode = 200;
//         res.end("Welcome to Home Page");

//     }
//     else if (req.url === "/about") {

//         res.statusCode = 200;
//         res.end("Welcome to About Page");

//     }
//     else {

//         res.statusCode = 404;
//         res.end("Page Not Found");

//     }

//     res.end("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFKDxEvYlDeUo63zaaK0CgDxUGmcVfpTejIRqvCBmCPg&s=10")

// });

// // server.listen(3000, () => {
// //     console.log("Server Started");
// // });




// //return a  new instance of server 
// //  const server2  =  http.createServer(); //return a  new instance of server 
// server.listen(3000, () => {
//     console.log("server started on port", 3000);
// })
// //  console.log(server === server2);



// const http = require("http");

// const server = http.createServer((req, res) => {

//     if (req.url === "/") {

//         res.writeHead(200, {
//             "Content-Type": "text/plain"
//         });

//         return res.end("Welcome to Home Page");

//     }

//     else if (req.url === "/about") {

//         res.writeHead(200, {
//             "Content-Type": "text/plain"
//         });

//         return res.end("Welcome to About Page");

//     }

//     else if (req.url === "/photo") {

//         res.writeHead(200, {
//             "Content-Type": "text/html"
//         });

//         return res.end(`
//             <h1>My Photo</h1>
//             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFKDxEvYlDeUo63zaaK0CgDxUGmcVfpTejIRqvCBmCPg&s=10" width="300">
//         `);

//     }

//     else {

//         res.writeHead(404, {
//             "Content-Type": "text/plain"
//         });

//         return res.end("Page Not Found");

//     }
//     req.on("data",(chunks)=>{
//         console.log(chunks)
//     })

// });

// server.listen(3000, () => {
//     console.log("Server started on port 3000");
// });