import{Router}from "express"
import * as messageService from "./service/message.service.js"
import { errorHandler } from "../../middlewares/error-handler.middleware.js"
import {authenticationMiddleware}from "../../middlewares/authentication.middleware.js"

const messageController=Router()

messageController.post("/send",errorHandler(messageService.sendMessageService))
messageController.get("/list",errorHandler(messageService.getMessageService))
messageController.get("/messages",authenticationMiddleware(),errorHandler(messageService.getUserMessageService))
export default messageController