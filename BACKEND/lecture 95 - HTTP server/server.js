import http from "node:http";

const server = http.createServer((req, res) => {

    console.log("hii");

    // res.end("Hello Ravi!");
    // console.log(req.headers);
    // console.log(res)
    console.log(res)


});




//return a  new instance of server 
//  const server2  =  http.createServer(); //return a  new instance of server 
server.listen(3000,()=>{
    console.log("server started on port",3000);
})
//  console.log(server === server2);
