const fs=require('fs');
fs.readFile("employee.json","utf-8",(err,data)=>{
    if(err){
        console.log(err);
        return;
    }
    const jsonData=JSON.parse(data);
    console.log(jsonData.employee);
});