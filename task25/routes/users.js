const express=require('express')
const router=express.Router()
const {getUsers,addUser}=require('../controllers/userController')
const auth=require('../middleware/auth')
router.get('/',getUsers)
router.post('/',auth,addUser)
module.exports=router