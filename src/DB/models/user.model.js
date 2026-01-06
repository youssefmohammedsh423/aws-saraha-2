import {systemRoles} from "../../constants/constants.js"
import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
username:{
    type :String,
    required:[true,"username required"],
    unique:[true,"username alreeady taken"],
    lowercase:true,
    trim:true,
    minlength:[3,"username must be at least 3"],
    maxlength:[20,"username must be at most 20"]
},
email:{
    type:String,
    unique:true,
    required:true
},
password:{
    type:String,
    required:[true,"password is required"],
},
phone:{
    type:String,
    required:[true,"phone must be required"]
},
age:{
    type:Number,
    required:true,
    min:[18,"age must be at least 18"],
    max:[100,"age must be at most 100"]
}
,
profileImage:String,
isDeleted:{
    type:Boolean,
    default:false
},
isEmailVerified:{
    type:Boolean,
    default:false
},
otp:String,
role:{
    type:String,
    default:systemRoles.USER,
    enum:Object.values(systemRoles )
}


},{timestamps:true});
export const User=mongoose.models.User ||mongoose.model("User",userSchema);