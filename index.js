import express from "express"
import bootstrap from "./src/main.js";
const app=express();

bootstrap(app,express);

app.listen(process.env.PORT,()=>{

})