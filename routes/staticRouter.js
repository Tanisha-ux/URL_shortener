import express from "express";
const staticRouter=express.Router();
 staticRouter.get("/",(req,res)=>{
    return res.render("index")
 })


export default staticRouter;