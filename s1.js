const jsonData = `{
"id":"53564",
"name":"Anji",
"age":18,
"place":"Hyderabad",
"email":"anji@gmail.com",
"address":{
"street":"Apt. 556",
"city":"delhi",
"zipcode":"796895-4564523"
}
"phone":"1-770-736-8061 x5644",
"website":"www.google.com"
}`
const obj=JSON.parse(jsonData);
console.log(obj.name);
console.log(obj.email);
console.log(obj.age);
console.log(obj.place);
console.log(obj.address.city);