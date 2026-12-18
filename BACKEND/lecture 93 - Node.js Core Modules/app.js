const fs = require("fs/promises");
const { create } = require("node:vfs");
//this is a callback fuction 
// fs.writeFile("hello.txt", "i am ravi", (err) => {

//     if (err) {
//         console.log("Error aa gaya:", err);
//         return;
//     }

//     console.log("Data write ho gaya");

// });

//this is sycronous file 
// try {
//     fs.writeFileSync("hello.txt", "i am ravi");

//     console.log("Data write ho gaya");
// }
// catch (err) {
//     console.log("Error aa gaya:", err.message);
// }


//this is asyncronous file 

async function writeFile(params) {
    try {
        const data =  await fs.writeFile("hello.txt" , "i am here ");
        console.log("data write ho gaya hai ")
        
    } catch (error) {
        console.log("Error a gaya hai")
        
    }
    
}
// writeFile();


const readFile = async (params) => {
    try {
        const data = await fs.readFile("hello.txt", "utf8");

        console.log(data);

    } catch (error) {
        console.log(error.message);
    }
};

// readFile();
 let student = {
    name : "ravi",
    age : 19,
    gender : 'male',
 }
 async function writeFile(params) {
    try {
        const data = await fs.writeFile("student.json" , JSON.stringify(student,null," "))
        
    } catch (error) {
        console.log(error.message);

        
    }
    
 }
//  writeFile();
async function readStudentFile() {
    try {
        const data = await fs.readFile("student.json", "utf8");

        console.log(data); // JSON string print hogi

        const student = JSON.parse(data); // String -> JavaScript object

        console.log(student);
        console.log(student.name);

    } catch (error) {
        console.log(error.message);
    }
}

// readStudentFile();
async function appendData() {
    try {
        await fs.appendFile("student.text", "\nI am learning Node.js");

        console.log("Data append ho gaya!");
    } catch (error) {
        console.log(error.message);
    }
}

// appendData();
async function deleteFile() {
    try {
        await fs.unlink("student");

        console.log("File delete ho gayi!");
    } catch (error) {
        console.log(error.message);
    }
}

deleteFile();

async function createFolder(params) {
    await fs.mkdir("ravi" )
       try {
        await fs.mkdir("students");

        console.log("Folder create ho gaya!");
    } catch (error) {
        console.log(error.message);
    }
    
}
// createFolder();


const path = require("path")
console.log(path.join("data", "user.json"))//yaha mere ko data folder ke ander user.json ki file dega 
console.log(path.resolve("data", "user.json"))



