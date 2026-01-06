import { compareSync, hashSync } from "bcrypt";
import BlackListTokens from "../../../DB/models/balck-list-tokens.models.js";
import { User } from "../../../DB/models/user.model.js";
import { Decryption, Encryption } from "../../../utils/encryption.utils.js";
import  jwt from "jsonwebtoken" 
import generateToken from "../../../utils/generate-tokens.utils.js";
import {v4 as uuidv4} from "uuid"
import asyncHandler from "express-async-handler"
// export const   getProfile=async (req,res,next)=>{
//     try {
//     const{accesstoken}=req.headers;
//     const decodedData=jwt.verify(accesstoken,process.env.JWT_SECRET_LOGIN);
//     //check if the token is blacklisted
//     const isTokenBlackListed=await BlackListTokens.findOne({tokenId:decodedData.jti})
//     if(isTokenBlackListed)return res.status(401).json({message:"plz login first"})
//         const user=await User.findById(decodedData._id)

//     if(!user)return res.status(404).json({message:"user not found"})
//         //decrypt phone
//     user.phone=await Decryption({cipher:user.phone,secretKey:process.env.ENCRYPTED_KEY})

//     return res.status(200).json({message:"user found successfully",user})        
//         } catch (error) {
//         console.log("catched error from profileService",error);
//         return res.status(500).json({message:"internal server error",error})
        
//     }
// }
export const profileService=asyncHandler(
    async (req,res)=>{
 const {_id}=req.loggedInUser
const data=await User.findById(_id)
data.phone=Decryption({value:data.phone,secret:process.env.ENCRYPTION_SECRET_KEY})
res.status(200).json({message:"success",data})
 }
)

export const updatePasswordService=async(req,res,next)=>{
    try {
        const {_id}=req.loggedInUser
        const {oldPassword,newPassword,confirmNewPassword}=req.body;

        if(newPassword!==confirmNewPassword){
            return res.status(400).json({msg:"password does not match"})
        }
        const user=await User.findById(_id)
        if(!user){
            return res.status(404).json({msg:"user not found"})
        }
        const isPasswordMatched=compareSync(oldPassword,user.password)
        if(!isPasswordMatched){
            return res.status(400).json({msg:"invalid password"})
        }
        //hash new password
        const hashedPassword=hashSync(newPassword,process.env.SALT)
        user.password=hashedPassword
        await user.save()
        //revoke user token
        await BlackListTokens.create(req.loggedInUser.token)

        return res.status(200).json({msg:"user updated successfuly"})

    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"something went wrong",error:error.message})
    }
}
export const updateProfileService=async (req,res,next)=>{
    try {
        const {_id}=req.loggedInUser
        const {email,username,phone}=req.body
        const user=await User.findById(_id)
        if(!user){
            return res.status(404).json({msg:"user not found"})
        }
       if(username) user.username=username
        if(phone)user.phone=Encryption({value:phone,secretKey:process.env.ENCRYPTED_KEY})
        if(email){
            //check email exist and registered or not
            const isEmailExist=await User.findOne({email})
            if(isEmailExist){
                return res.status(409).json({msg:"email already exist"})

            }
        //generate token
        const token=generateToken({
            publicClaims:{email:user.email},
            registeredClaims:{
                expiresIn:process.env.COMFIRM_EMAIL_EXPIRATION_TIME,
                jwtid:uuid4()
            },
            secretKey:process.env.JWT_SECRET
        })
          const confirmEmailLink=`${req.protocol}://${req.headers.host}/auth/verify/${token}`

         emitter.emit("sendEmail",{
                  to: email,
                  subject: "verify your acc",
                html: `
                <h1>verify your acc</h1>
                <a href="${confirmEmailLink}">click to verify</a>
            `,
            email
        });
        user.email=email
        user.isVerified=false
        
        
        }
        await user.save()
        res.status(200).json({msg:"profile updated successfully"})
    }catch (error) {
        console.log(error);
        return res.status(500).json({msg:"something went wrong",error:error.message})
    }
}
export const listUserService=async (req,res,next)=>{
    try {
    const users=await User.findOne({},'-password -__v')    
    return res.status(200).json({msg:"success",data:users})
    } catch (error) {
         console.log(error);
        return res.status(500).json({msg:"something went wrong",error:error.message})
    
    }
}