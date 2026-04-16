const auth=(req,res,next)=>{
const token=req.headers.token
console.log("Auth:",token)
if(!token){
    return res.status(401).json({success:false,message:"Unauthorized"})
}
if(token!=="12345"){
    return res.status(403).json({success:false,message:"Invalid token"})
}
next()
}
module.exports=auth