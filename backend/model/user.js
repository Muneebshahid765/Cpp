const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({

    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true
    },
    role:{
        type:String,
        enum:['user','admin'],
        default:"user"
    },
    date:{
        type:Date,
        default:Date.now()
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    resetPasswordToken:String,
    resetPasswordExpireAt:Date,
    verificationToken:String,
    verificationTokenExpireAt:Date
},
{
    timestamps:true
})

const auth=mongoose.model("Authentication",userSchema);
module.exports=auth