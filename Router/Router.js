const express=require('express')
const controller=require('../Controller/Controller')
const route=express.Router()
const uploader=require('../Middleware/Multer')
const auth=require('../Middleware/Auth')
// const static=(express.static())





route.post('/register',controller.register)

route.get('/login',controller.login)

route.post('/user',auth,uploader.single('photo'),controller.createUser)

route.post('/user/:id',auth,controller.findUser)

route.get('/user',auth,controller.allUsers)

route.delete('/user/:id',auth,controller.deleterUser)

route.put('/user/:id',auth,controller.updateUser)


module.exports=route