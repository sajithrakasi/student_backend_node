const mongoose=require("mongoose")
const studentSchema=new mongoose.Schema({

    name: String,
    email: String,
    phone: Number,
    enrollNum: String,
    date: String,
    feesTerm1:Number,
    feesTerm2:Number,

})
const UserModel=mongoose.model('studentData',studentSchema)
module.exports=UserModel