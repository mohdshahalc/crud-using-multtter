const jwt=require('jsonwebtoken')
require('dotenv').config()

const secret="Mytoken"

module.exports=function (req,res,next){
      // console.log(req.headers);
      
       
      const header = req.headers["autherization"];
       
       const token=header && header.split(" ")[1]

       if(!token) return res.json("please enter the token")
  
        try {
             const decode=jwt.verify(token,secret)
            //  req.user=decode
             next()

        } catch (error) {
              res.json({message:"invalid token"})
        }
       }


