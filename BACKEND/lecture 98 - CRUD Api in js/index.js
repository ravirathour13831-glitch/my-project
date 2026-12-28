
import express from "express";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import { todo } from "node:test";


const PORT = 4000;
const app = express();

app.use(express.json());
app.use(express.static("public"));




app.post("/todos", async (req, res) => {

    const { title, description } = req.body || {};

    if (!title?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Title is required"
        });
    }

    if (!description?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Description is required"
        });
    }

    const newtodo = {
        id: crypto.randomUUID(),
        title,
        description,
        iscompleted: false,
        createdAt: Date.now()
    };

    let data = [];

    try {
        const raw = await fs.readFile("todos.json", "utf8");
        data = JSON.parse(raw) || [];

    } catch (error) {

        if (error.code === "ENOENT") {
            await fs.writeFile("todos.json", "[]");
            data = [];
        } else {
            return res.status(500).json({
                success: false,
                message: "Error reading todos file"
            });
        }
    }

    data.push(newtodo);

    await fs.writeFile(
        "todos.json",
        JSON.stringify(data, null, 2)
    );

    res.status(201).json({
        success: true,
        message: "Todo created successfully",
        todo: newtodo
    });
});

async function  gettodos(){
        let data = [];
    try {
        const row  =  await fs.readFile("todos.json", "utf8");
         data = JSON.parse(row) || [];
        
    }catch (error) {

        if (error.code === "ENOENT") {
            await fs.writeFile("todos.json", "[]"); 

        }
    }

    
    return  data;

    }

app.get("/todos",async(req , res)=>{
   

  const todos =  await gettodos();

    res.status(200).json({
        success:true,
        massage : "todos fetched successfully",

        todos,
    })
})


app.get("/todos/:id", async (req, res) => {

    const { id } = req.params;

    const   todos = await gettodos();

    const todo = todos.find((todo) => todo.id === id);

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: "Todo not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Todo fetched successfully",
        todo
    });

});


app.patch("/todos/:id", async (req, res) => {

    const { title, iscompleted, description } = req.body || {};
    const { id } = req.params;

    const todos = await gettodos();

    const todo = todos.find((todo) => todo.id === id);

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: "Todo not found"
        });
    }

    if (title?.trim()) {
        todo.title = title.trim();
    }

    if (description?.trim()) {
        todo.description = description.trim();
    }

    if (typeof iscompleted === "boolean") {
        todo.iscompleted = iscompleted;
    }

    await fs.writeFile(
        "todos.json",
        JSON.stringify(todos, null, 2)
    );

    res.status(200).json({
        success: true,
        message: "Todo updated successfully",
        todo
    });

});




app.listen(PORT, () => {
    console.log(`Server is started: ${PORT}`);
});
