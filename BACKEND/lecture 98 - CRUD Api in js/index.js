
import express from "express";
import crypto from "node:crypto";
import fs from "node:fs/promises";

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


app.listen(PORT, () => {
    console.log(`Server is started: ${PORT}`);
});
