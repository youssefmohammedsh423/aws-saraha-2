import mongoose from "mongoose";
export const database_connect=async ()=>{
try {
 await mongoose.connect(process.env.DB_URI)
console.log("database connect");

} catch (error) {
    console.log("error connecting to db",error);
    
}}