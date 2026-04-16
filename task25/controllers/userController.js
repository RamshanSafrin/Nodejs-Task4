let users=[
{id:1,name:"Saf"},
{id:2,name:"Ravi"}
]
const getUsers=(req,res)=>{
console.log("Get users")
res.status(200).json({success:true,data:users})
}
const addUser=(req,res)=>{
const {name}=req.body
if(!name){
    return res.status(400).json({success:false,message:"Name required"})
}
const newUser={id:users.length+1,name}
users.push(newUser)
res.status(201).json({success:true,message:"User added",data:newUser})
}

module.exports={getUsers,addUser}