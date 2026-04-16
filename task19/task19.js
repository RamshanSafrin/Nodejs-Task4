const express=require('express')
const app=express()
const adminRoutes=require('./routes/admin')
app.get('/',(req,res)=>{
res.status(200).json({message:"Public route"})
})
app.use('/admin',adminRoutes)
app.listen(3000,()=>{
console.log("Server running on port 3000")
})