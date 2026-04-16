const express=require('express')
const app=express()
const userRoutes=require('./routes/users')
const logger=require('./middleware/logger')
app.use(logger)
app.use('/api/users',userRoutes)
app.listen(3000,()=>{
console.log("Server running on port 3000")
})