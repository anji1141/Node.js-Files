// console.log("start");
// setTimeout(()=>{
//     console.log("setTimeout")
// },0);
// setImmediate(()=>{
//     console.log("setimmediate")
// });
// process.nextTick(()=>{
//     console.log("nextTick")
// });
// console.log("end")

// const EventEmitter = require("events");
// const emitter = new EventEmitter();
// emitter.on("message",()=>{
//     console.log("meassage received")
// });
// emitter.emit("message");


// emitter with data:
const EventEmitter = require("events");
const emitter = new EventEmitter();
emitter.on("login",(username)=>{
    console.log(`${username} logged in`)
});
emitter.emit("login","Anji")
