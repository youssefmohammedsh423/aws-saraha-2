import { compareSync, hashSync } from "bcrypt";
import {User} from "../../../DB/models/user.model.js"
import { Encryption } from "../../../utils/encryption.utils.js";
import { emitter } from "../../../services/send-emails.service.js";
import jwt from "jsonwebtoken";
import {v4 as uuidv4} from "uuid"
import BlackListTokens from "../../../DB/models/balck-list-tokens.models.js";
export const signUpService=async (req,res,next)=>{
    try {
        const {email,username,confirmPassword,password,phone,age}=req.body;

        if(password!==confirmPassword)return res.status(500).json({message:"comfirmPassword and password dose not match"})

        const isEmailExist =await User.findOne({email})
        if(isEmailExist)return res.status(409).json({message:"email already exists"})

            //hash password
            const hashedPassword=hashSync(password,+process.env.SALT)
            
            //encrypt phone
             const  encryptedPhone=await Encryption({value:phone,secretKey:process.env.ENCRYPTED_KEY})


const token=jwt.sign({email},process.env.JWT_SECRET,{expiresIn:"1h"})

            const confirmEmailLink=`${req.protocol}://${req.headers.host}/auth/verify/${token}`
             //send verification email
           emitter.emit("sendEmail",{
          to: email,
          subject: "verify your acc",
        html: `
        <h1>verify your acc</h1>
        <a href="${confirmEmailLink}">click to verify</a>
    `
});


        const user=await User.create({email:email,password:hashedPassword,age,phone:encryptedPhone,username})
        if(!user)return res.status(500).json({message:"create user failed , try again later"})

        return res.status(201).json({message:"user created successfully" ,user})
    } catch (error) {
        console.log("error fron signUpServices",error);
        return res.status(500).json({success:false,message:"internalserver error",error})
    }
}
export const verifyEmailService=async (req,res,next)=>{
  try {
      const {token}=req.params;
      const decodedData=jwt.verify(token,process.env.JWT_EMAIL_SECRET)
      const user=await User.findOneAndUpdate({email:decodedData.email},{isEmailVerified:true},{new:true})
    console.log(decodedData);
    
      return res.status(200).json({message:"email verifyied successfully",user})
  } catch (error) {
    console.log(error);
    return res.status(500).json({message:"internal server error",error})
  }
}
export const signInService=async(req,res,next)=>{
try {
    const {password,email}=req.body;

const user=await User. findOne({email})
if(!user)return res.status(404).json({message:"invalid email or password"})

    const isPasswordMatch=compareSync(password,user.password)
    if(!isPasswordMatch)return res.status(404).json({message:"invalid email or password"})

      const accessToken=jwt.sign({_id:user.id,email:user.email},
        process.env.JWT_SECRET,
        {expiresIn:"1h",jwtid:uuidv4()})

      const refreshToken=jwt.sign({_id:user.id,email:user.email},
        process.env.JWT_SECRET_REFRESH,
        {expiresIn:"2d",jwtid:uuidv4()})

    return res.status(200).json({message:"user loggedin successfully",accessToken,refreshToken})

} catch (error) {
return res.status(500).json({message:"internal server error",error})    
}
}
export const RefreshTokenService=(req,res,next)=>{
  try {
    const {refreshtoken}=req.headers;
    const decodedData=jwt.verify(refreshtoken,process.env.JWT_SECRET_REFRESH)
    const accessToken=jwt.sign({_id:decodedData._id,email:decodedData.email},process.env.JWT_SECRET_LOGIN,{expiresIn:"1h"})
    return res.status(200).json({message:"token refreshed successfully",accessToken})
  } catch (error) {
    console.log(error);
    return res.status(500).json({message:"internal server error",error})
  }
}
export const SignOutService=async (req,res,next)=>{
  try {
    const {accesstoken,refreshtoken}=req.headers;
    //verify the token
    const decodedData=jwt.verify(accesstoken,process.env.JWT_SECRET_LOGIN)
    const decodedRefershToken=jwt.verify(refreshtoken,process.env.JWT_SECRET_REFRESH)

    //insert token id to blackList
    const revokedToken=await BlackListTokens.insertMany([
      {
        tokenId:decodedData.jti,
        expiryDate:decodedData.exp
      },{
        tokenId:decodedRefershToken.jti,
        expiryDate:decodedRefershToken.exp
      }
    ])
    return res.status(200).json({message:"you are loged out successfully"})
  } catch (error) {
    console.log(error);
    return res.status(500).json({message:"internal server error",error})
  }
}
export const forgetPasswordService=async(req,res,next)=>{
 try {
   const {email}=req.body;
  const user=await User.findOne({email})
if(!user)return res.status(404).json({message:"this email is not registered"})
//generate otp
const otp=Math.floor(Math.random() *10000)
//send otp to user throught email
emitter.emit("sendEmail",{
  to:user.email,
  subject:"Reset your password",
  html:`
  <h1>welcom to saraha app</h1>
  <p>otp is ${otp}</p>`,
  email:user.email
})
const hashedOtp=hashSync(otp.toString(),+process.env.SALT)
user.otp=hashedOtp;
await user.save()
return res.status(200).json({message:"otp send successfully"})
 } catch (error) {
  console.log(error);
  return res.status(500).json({message:"something went wrong",error:error.message})
 }

}
export const resetPasswordService=async(req,res,next)=>{
  try {
 const {email,otp,password,confirmPassword}=req.body;
 if(password!==confirmPassword){return res.status(400)
  .json({msg:"password and confirm password does not match"})}

  const user=await User.findOne({email})
  if(!user){
    return res.status(404).json({msg:"this email is not registered"})}
    const isOtpMatched=compareSync(otp.toString(),user.otp)

    if(!user.otp)return res.status(400).json({msg:"plz generate otp first"})

    if(!isOtpMatched)return res.status(400).json({msg:"invalid otp"})

      const hashedPassword=hashSync(password,+process.env.SALT)

      await User.updateOne({email},{password:hashedPassword,$unset:{otp:""}})

      return res.status(200).json({message:"password reset successfully"})
  } catch (error) {
     console.log(error);
  return res.status(500).json({message:"something went wrong",error:error.message})
 
  }
}