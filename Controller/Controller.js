const {User,Admin}=require('../Model/Model')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')

const secret="Mytoken"


exports.register=async(req,res)=>{
    
    try {

        console.log(req.body);
        
    const {email,password}=req.body
    const user= await Admin.findOne({email})    
    

    
    if(user) return res.send("Mail id already registered")
    
    const hashPassword=await bcrypt.hash(password,10)

    const Update= new Admin({email,password:hashPassword})
    await Update.save()
    res.send("Registered successfully")
        
    } catch (error) {
        console.log(error.message);
        
    }
}

    exports.login=async(req,res)=>{
        try {
            const {email,password}=req.body
            const user=await Admin.findOne({email})
            if(!user) return res.send("user not found")

                const pass=await bcrypt.compare(password,user.password)
                if(!pass) return res.send("User and password not match")
                const token=jwt.sign({id:user._id},secret,{expiresIn:"10m"})

            
            res.json({ message: "Admin loged successfully", token: token })
            
        } catch (error) {
            console.log(error.message);
        }
    }

    exports.createUser=async(req,res)=>{
        try {
               const data=req.body
               const photo=req.file?req.file.filename:null


               const existing= await User.findOne({name:data.name})
               if(existing) return res.json({message:"name is already used set another name"})
            
                const user= new User({...data,photo})
                await user.save()
            res.json({message:"User created successfully"})
        } catch (error) {
             console.log(error.message);
        }
    }

    exports.allUsers=async(req,res)=>{
        try {
            const user=await User.find()
            res.json({user})
        } catch (error) {
             console.log(error.message);
        }
    }

    exports.findUser=async(req,res)=>{
        try {
            const id=req.params.id
            const user= await User.findOne({id:id})
            if(!user) res.json({message:"invalid user id"})
            res.json({user})
            
        } catch (error) {
            console.log(error.message);
        }
    }

    exports.deleterUser=async(req,res)=>{
        try {
            const id=req.params.id
            const user=await User.deleteOne({id:id})
            if(!user) return res.json({message:"user not found"})
            res.json({message:"delete success"})
        } catch (error) {
        console.log(error.message);
        }
    }

    exports.updateUser=async(req,res)=>{
        try {
           
            const user=await User.findOneAndUpdate(
                {id:req.params.id},
                {$set:req.body},
                {runValidators:true,new:true}
            )
            res.json({ message: "User updated successfully", user });

        } catch (error) {
            console.log(error.message);
        }
    }

