import joi from "joi"
export const signUpSchema={
    body:joi.object({
        username:joi.string().required().min(10).max(20).required().alphanum().messages({
            "string.alphanum":"string must be alphanum",
            "string.base":"usernam must be string",
            "string.required":"username must be required"
        }),
        email:joi.string().email({
            tlds:{
                allow:['com','org']
            },
            minDomainSegments:1,
            maxDomainSegments:3,
            multiple:true,
            // separator:#
        }),
        password:joi.string().required()
        .regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9])[A-Za-z\d^A-Za-z0-9]{6,11}$/)
        .messages({
            "string.pattern.base":"password must contain special characters and digits between 5 and 12"
        }),
        confirmPassword:joi.string().valid(joi.ref("password")).required(),
        phone:joi.string().required(),
        age:joi.string().alphanum(),
        gender:joi.string().required().valid("male","female"),
        skills:joi.array().items(joi.string(),joi.number()),
        bestSkill:joi.string().valid(joi.in("skills"))
    }).options({presence:"required"})
}