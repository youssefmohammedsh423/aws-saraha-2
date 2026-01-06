import "./DB/models/index.js";

import { database_connect } from "./DB/connection.js";
import authController from "./modules/auth/auth.controller.js";
import userController from "./modules/user/user.controller.js"
import messageController from './modules/message/message.controller.js'
import path from "path"
import {config} from "dotenv"
import {globalErrorHandler} from "./middlewares/error-handler.middleware.js"
if(process.env.NODE_ENV==='dev')config({path:path.resolve('src/config/.dev.env')});
if(process.env.NODE_ENV==='prod')config({path:path.resolve('src/config/.prod.env')});
config()
const bootstrap=(app,express)=>{
app.use(express.json());
database_connect()
app.use("/auth",authController)
app.use("/user",userController)
app.use("/message",messageController)


 app.use(globalErrorHandler);
}
export default bootstrap;