
const mogoose=require('mongoose')

mogoose.connect('mongodb://localhost:27017/test')
// mongodb://localhost:27017/
const userSchema=mogoose.Schema({
    id:Number,
    name:{
        type:String,
        // required:true
    },
    email:{
        type:String
    },
    // password:{
    //     type:String,
    //     minlength:3
    // },
    address:String,
    photo:String,
    age:Number,
})

const adminSchema=mogoose.Schema({
    email:String,
    password:String
})

const User=mogoose.model("user",userSchema)

const Admin=mogoose.model('admin',adminSchema)

module.exports={User,Admin}