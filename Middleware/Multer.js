const multer=require('multer')


const storage=multer.diskStorage({
    destination:"files",
    filename:(req,file,cb)=>cb(null,Date.now()+"_"+file.originalname)
})

const uploader=multer({storage})
module.exports=uploader