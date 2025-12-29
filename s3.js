const fs=require("fs")
const employee={
    name:"Suresh",
    age:35,
    salary:30000,
    place:"hyderabad",
    subject:"Fullstack",
    skills:["HTML","CSS","Javascript"]
    
};
fs.writeFileSync(
    "employee.json",
    JSON.stringify(employee,null,2)
);
console.log("JSON file created");