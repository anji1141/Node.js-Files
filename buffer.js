// const buf=Buffer.from("hello node");
// console.log(buf);

// console.log(buf.toString());
// const buf=Buffer.from([65,66,67]);
// console.log(buf.toString());

// const buf=Buffer.allocUnsafe(10,"A");
// console.log(buf);

// const buf=Buffer.from("welcome");
// console.log(buf);
// console.log(buf.toString());

// const buf=Buffer.alloc(10);
// buf.write("imran");
// console.log(buf);
// console.log(buf.toString());

// const buf=Buffer.from("anji");
// console.log(buf.length)

// const buf=Buffer.from("anji");
// const sliced=buf.slice(0,4);
// console.log(sliced);
// console.log(sliced.toString());

// const buf1=Buffer.from("anji");
// const buf2=Buffer.alloc(10);
// buf1.copy(buf2);
// console.log(buf2.toString());
// console.log(buf2);

const fs=require("fs");
const stream  =fs.createReadStream("file.txt");
stream.on("data",(chunk)=>{
    console.log("chunk received");
    console.log(chunk);
});
stream.on("end",()=>{
    console.log("file reading completed");
});