
// let x = 10

// function addn(a){
//     console.log(a)
// }
// addn(4)

// function random(){
//     console.log(x)



// }
// random()
// for( let i=1; i<=10; i++){
//     console.log(i)
// }


// console.log("hello world JavaScript");
// for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 0) {
//     }
//         console.log(i);

// }

// let i = 1


// while (i <= 10) {
//     if(i === 6){
//         break;
//     }
//     console.log(i);
//     i = i + 1;
// }

// function nam() {
//     setTimeout(()=>{
//         console.log("hello ravi")
//         console.log(Math.random()+1)
//     },2000)
    
// }
// function random(){
//     setInterval(()=>{
//         console.log("hello")
//         console.log(Math.floor(Math.random()*6 +1))
//     },1000)
// }
// random()
//  nam();

 const student = {
    name : "ravi", 
    cla : "b.tech",
    branch :"computer Science"
 };

 const {name ,cla, branch} = student
 console.log(name )

 class servent {
    constructor(name, id, address){
        this.name  = name;
        this.id = id;
        this.address = address;
    }
 }


const servent1 =  new servent("ravi",415,"sitapur")
console.log(servent1.name)
console.log(servent1.address)

    
