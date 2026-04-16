const express=require('express')
const router=express.Router()

const {getUsers,getList}=require('../controllers/userController')
router.get('/',getUsers)
router.get('/list',getList)
module.exports=router