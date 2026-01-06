import jwt from "jsonwebtoken";
export const verifyToken=({token,secretKey})=>{
    return jwt.verify(token,secretKey)
}