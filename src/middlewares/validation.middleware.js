
export const validationMiddleware=(schema)=>{
    return (req,res,next)=>{
        const schemaKeys =Object.keys(schema)//[body,query]
        console.log(schemaKeys);

        let valditionError=[]
        
    for(const key of schemaKeys){
        console.log(key);
        
        const {error}=schema[key].validate(req[key],{abortEarly:false})
    console.log(error?.details);
    if(error){
valditionError.push(error.details)
    }
    
    }
    if(valditionError.length){
return res.status(400).json({msg:"validationError",error:valditionError})
    }
    next()
    }


}