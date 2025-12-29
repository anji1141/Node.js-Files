// console.log("start");
// process.nextTick(() => {
//     console.log("Runs before any async task");
// });
// setImmediate(()=>{
//     console.log("immediate")
// });
// setTimeout(()=>{
//     console.log("settimeout");

// },2000);
// let count=0;
// const interval =setInterval(()=>{
//     count++;
//     console.log(count);
//     if(count===4)clearInterval(interval);

// },1000);
// Promise.resolve().then(()=>console.log("promise"));
// console.log("end");

//19-12-25
// function greet(name,callback){
//     console.log("hello" +name);
//     callback();
// }
// function sayBye(){
//     console.log("goodbye")
// }
// greet("Akhil",sayBye)


// function fetchUserData(userid,callback){
//     setTimeout(()=>{
//         const user={
//             id:userid,
//             name:"anji"
//         };
//         callback(user);
//     },2000)
// }
// console.log("fetching data.....")
// fetchUserData(1,(user)=>{
//     console.log("User:",user)
// });
// console.log("other work continues...")


// setTimeout(()=>{
//     console.log("step 1");
//     setTimeout(()=>{
//     console.log("step 2");
//     setTimeout(()=>{
//     console.log("step 3");
//     setTimeout(()=>{
//     console.log("step 4");    
//     },2000);    
//     },2000);
//     },2000);
// },2000);

function getAge(age,callback){
    setTimeout(()=>{
        if(age<0){
            callback("invalid age",null)
        }
        else{
            callback(null,age)
        }
    },1000);
}
getAge(-22,(err,result)=>{
    if(err){
        console.log("Error:",err)
    }else{
        console.log("Age",result)
    }
});