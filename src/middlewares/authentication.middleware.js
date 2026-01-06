import BlackListTokens from "../DB/models/balck-list-tokens.models.js";
import { User } from "../DB/models/user.model.js";
import { verifyToken } from "../utils/tokens.utils.js";

export const authenticationMiddleware=()=>{
    return async (req,res,next)=>{
        try {
            const {accesstoken}=req.headers;
            if(!accesstoken){
                return res.status(400).json({message:"plz login"})
            }
            //verify token
            const decodedToken=verifyToken({token:accesstoken,secretKey:process.env.JWT_SECRET})
            //check if the token blacklisted
            const isTokenBlackListed=await BlackListTokens.findOne({tokenId:decodedToken.jti})
            if(isTokenBlackListed){
                return res.status(401).json({message:"this token is expired plz login again to generate a correct token "})
            }
            //get data from database
            const user=await User.findById(decodedToken._id,'-password -__v').lean()  
            if(!user){
                return res.status(401).json({message:"plz signup"})
            }
            req.loggedInUser=user;
            req.loggedInUser.token={tokenId:decodedToken.jti,expiresAt:decodedToken.exp}
            next()
        } catch (error) {
            console.log(error);
            if(error.name==="TokenExpiredError"){
             return res.status(401).json({message:"this token is expired plz login again to generate a correct token "})

            }
            return res.status(500).json({message:"something went wrong"})
        }
    }
}
export const authorizationMiddleware=(allowedRoles)=>{
    return (req,res,next)=>{
        try {
            const {role:loggedInUserRole}=req.loggedInUser
            const isRoleAllowed=allowedRoles.includes(loggedInUserRole)//true ||false
            if(!isRoleAllowed)return res.status(401).json({msg:"unauthorized"})
                
            next()
        } catch (error) {
            console.log(error);
            return res.status(500).json({msg:"something went wrong"})
        }
    }
}