const getUsers=(req,res)=>{
console.log("Controller: getUsers")
res.status(200).json({message:"Application running successfully"})
}
module.exports={getUsers}