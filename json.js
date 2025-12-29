// const jsonData=`{
//     "name":"Anji",
//     "age":"18",
//     "branch":"cse",
//     "college":"MRDU"
// }`
// const obj=JSON.parse(jsonData);
// console.log(obj.name);
// console.log(obj.age);
// console.log(obj.branch);
// console.log(obj.college);


// const fs=require("fs");
// const student={
//     name:"Suresh",
//     age:35,
//     salary:30000,
//     place:"hyderabad",
//     subject:"Fullstack",
// };
// fs.writeFileSync(
//     "student.json",
//     JSON.stringify(student,null,1)
// );
// console.log("JSON file created");

// const user={
// "name":"Anji",
// "age":"19",
// "place":"hyd",
// "email":"Anji@gmail.com"
// };
// const json=JSON.stringify(user,["age","place"],2);
// const jsons=JSON.stringify(user,null,2);
// console.log(json);
// console.log(jsons);

const http=require("http");
http.createServer((req,res)=>{
    res.write("hello world iam from node.js");
    res.end()
}).listen(3001);
console.log("server running at http://localhost:3001");