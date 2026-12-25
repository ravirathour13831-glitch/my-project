
import express from "express";
// import cors from "cors";
import products from "./products.json" with { type: "json" };

const app = express();
// app.use(express.text())
app.use(express.json())

// Middleware
// app.use(cors());
// app.use(express.json());

// Students data
const students = [
    {
        id: "1",
        name: "aditya",
        age: "20"
    },
    {
        id: "2",
        name: "ravi",
        age: "20"
    },
    {
        id: "3",
        name: "mushkan",
        age: "21"
    }
];

// Default route
app.get("/", (req, res) => {
    res.status(200).send("This is my default");
});

// About route
app.get("/about", (req, res) => {
    res.status(200).send("About");
});

// Contact route
app.get("/contact", (req, res) => {
    res.status(200).send("Contact me");
});


// Get student by ID
app.get("/students/:id", (req, res) => {

    const { id } = req.params;

    const student = students.find((std) => std.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});
// Get all students

app.get("/students", (req, res) => {
    res.status(200).json(students);
});


// Get products with search
app.get("/products", (req, res) => {

    const { name } = req.query;

    let result = [...products];

    if (name) {
        result = result.filter((p) =>
            p.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    if (result.length === 0) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(result);
});

app.post("/products" , (req,res) => {
    // console.log(req.body)
    const{name ,category, price,image } = req.body;
    let newid = products.length +1;
    let newproduct = {
        id : newid,
        name,
        price, 
        category,
        image,
        rating :0,
    };
    products.push(newproduct);

    res.status(201).json({
    data:newproduct,
    massage:"product created successfully",
})


        

} )



// Start server
app.listen(3000, () => {
    console.log("App running at http://localhost:3000");
});
