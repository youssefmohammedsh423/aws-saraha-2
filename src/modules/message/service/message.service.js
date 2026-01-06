import {User}from "../../../DB/models/user.model.js"
import {Message}from "../../../DB/models/message.model.js"
export const sendMessageService=async(req,res,next)=>{
    const {body,ownerId}=req.body
    const user=await User.findById(ownerId)
    if(!user){
        return res.status(404).json({msg:"user not found"})
    }
    const message=await Message.create({
        body,
        ownerId
    })
    return res.status(201).json({msg:"message sent successfully",message})
}
export const getMessageService=async(req,res,next)=>{
const messages=await Message.findOne().populate(
    [{
        path:"ownerId",
        select:'-password -__v'
    }]
)
return res.status(200).json({msg:"success",data:messages})
}
export const getUserMessageService=async(req,res,next)=>{
try {
    const {_id}=req.loggedInUser
const messages=await Message.findOne({ownerId:_id})
return res.status(200).json({msg:"success",data:messages})
} catch (error) {
    console.log(error);
    return res.status(500).json({msg:"something went wrong",error:error.message })
}
}