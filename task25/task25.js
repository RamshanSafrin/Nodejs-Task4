const express=require('express')
const app=express()
app.use(express.json())
const logger=require('./middleware/logger')
const userRoutes=require('./routes/users')
const productRoutes=require('./routes/products')

app.use(logger)
app.use('/api/users',userRoutes)
app.use('/api/products',productRoutes)
app.listen(3000,()=>{
console.log("Server running on port 3000")
})