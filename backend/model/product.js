const mongoose=require('mongoose')
const userSchema= new mongoose.Schema({
    title:{
        type:String,
        require:true,
    },
    description:{
       type:String,
       require:true
    },
    price:{
       type:Number,
       require:true
    },
    image:{
    type:String,
    require:false
    },
    category:{
         type:String,
         require:true
    },
    date:{
        type:Date,
        default:Date.now()
    }
},
{
    timeStamp:true
}
)
const User=mongoose.model("user",userSchema);
module.exports =User;