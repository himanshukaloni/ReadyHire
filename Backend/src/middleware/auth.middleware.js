import blcaklistmodel from "../models/blacklistmodel.js";
import jwt from "jsonwebtoken";
import config from "../config/config.js";

async function getme(req, res, next){
          const token = req.cookies.token;
          if(!token){
                    return res.status(400).json({
                              message:"token not provided"
                    })                    
          }

          const isblcaklist = await blcaklistmodel.findOne({
                    token
          })

          if(isblcaklist){
                    return res.status(400).json({
                              message:"tocken Blacklisted"
                    })
          }

          try{
                    const decoded = jwt.verify(token, config.JWT_SECRET);
                    req.user = decoded;
                    next();

          }catch(err){

                    return res.status(400).json({
                              message:"invalid token"
                    })
                    
          }


}

export default {getme};