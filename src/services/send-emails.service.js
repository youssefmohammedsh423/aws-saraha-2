import nodemailer from "nodemailer"
import { EventEmitter } from "node:events"
export const SendEmailService=async ({
    to,
    subject,
    html,
    attachments
})=>{
    try {
        const transporter=nodemailer.createTransport({
            host:"smtp.gmail.com",
            port:465,
            secure:true,
            auth:{
                user:process.env.EMAIL_USER,
                pass:process.env.EMAIL_PASS
            },
            
        })
        const info=await transporter.sendMail({
            from:`<${process.env.EMAIL_USER}>`,
            to,
            subject,
            html,
            attachments
        })
    } catch (error) {
        console.log("error in sending email",error);
        return error
    }
}
export const emitter=new EventEmitter();
emitter.on("sendEmail",(...args)=>{
    console.log("event triggered",args );
    
    const{to,subject,html}=args[0];
    SendEmailService({
                to,
                subject,
                html
            })
            console.log("email sent ");
            
    })
    // SendEmailService({
    //                 to:email,
    //                 subject:"verify your acc",
    //                 html:`<h1>verify your acc</h1>`
    //             })
// })