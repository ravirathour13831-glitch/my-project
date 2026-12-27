import express from "express";

const Server = express();

Server.use(express());

Server.post("/post", (req,res)=>{
    const {name}  = req.body;
    console.log(name)
})

Server.listen(4000, ()=>{
    console.log('server is start ')
})