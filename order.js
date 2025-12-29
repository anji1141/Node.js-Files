const EventEmitter = require("events");
const orderEmitter = new EventEmitter();
orderEmitter.on("orderPlaced",(orderid)=>{
    console.log(`order ${orderid} placed`);
})
orderEmitter.on("paymentDone",(orderid)=>{
    console.log(`payment completed for ${orderid}`);
})
orderEmitter.emit("orderPlaced",101);
orderEmitter.emit("paymentDone",101);