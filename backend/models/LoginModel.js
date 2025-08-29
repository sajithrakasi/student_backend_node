const mongoose=require("mongoose")
const studentSchema=new mongoose.Schema({

    name: String,
    email: String,
   

})
const LoginModel=mongoose.model('LoginData',studentSchema)
module.exports=LoginModel