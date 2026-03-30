let express=require('express');
let mongoose=require('mongoose');
let app=express();
let {s}=require('./seed');
let {P1}=reuire("./db/product");
async function connectdb()
{
    await mongoose.connect(" mongodb://127.0.0.1:27017/Products");
    console.log("connected to db");
}
connectdb();

async function insert_to_to_db()
{
    await P1.create({
        Name:"Phone",
        price:30000,
        rating:4,
        url:"https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGhvbmV8ZW58MHx8MHx8fDA%3D"
    
    });
    
}
insert_to_db();

app.listen(3000,()=>{
    console.log("app is running at port 3000");
})


