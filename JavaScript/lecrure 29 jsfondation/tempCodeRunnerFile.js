// console.log("hello world JavaScript");
// for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 0) {
//     }
//         console.log(i);

// }

// let colour  =  "0123456789abcdf";

// function ran(){
// for (let i = 0; i<=6; i++){
//   let   setColour = ""

//     let random = Math.floor(Math.random()*16);
//     setColour = colour[random];
//     console.log(`#${random}`)



   
    
// }
// }

// setInterval(ran(),500)
const background = document.querySelector("#backgournd")
let colour = "0123456789abcdef"
setInterval((e)=>{
     let setcolour = ""

     for (let i= 0; i<5; i++){

          let random = Math.floor(Math.random()*16);
console.log(Math.floor(Math.random()*16))
setcolour += colour[random];

     }
console.log(`#${setcolour}`)

background.style.backgroundColor = `#${setcolour}f`;

   


},500)