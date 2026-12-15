// console.log(process.platform)
// console.log(process.version)
// console.log(process.uptime())
console.log("Start:", process.uptime());

setTimeout(() => {
    console.log("After 3 seconds:", process.uptime());
}, 3000);

