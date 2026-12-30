import usermodel from "../models/user.model.js";
import crypto from 'crypto';
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import blacklistmodel from "../models/blacklistmodel.js";
import authmiddleware from "../middleware/auth.middleware.js";

async function register(req, res) {
          const { username, email, password } = req.body;
          const alreadyexist = await usermodel.findOne({
                    $or: [
                              { username },
                              { email }
                    ]
          })

          if (alreadyexist) {
                    return res.status(409).json({
                              message: "user already exist"
                    })
          }


          const hashedpassword = crypto
                    .createHash('sha256')
                    .update(password)
                    .digest("hex");



          const user = await usermodel.create({
                    username,
                    email,
                    password: hashedpassword
          });

          const token = jwt.sign({
                    id: user._id
          }, config.JWT_SECRET, {
                    expiresIn: "1d"
          }
          )

          res.cookie("token", token, {
            httpOnly: true,
            secure: config.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

          res.status(200).json({
                    message:"user registered successfully",
                    user

          })


}


async function login(req, res){
          const {email, password} = req.body;
          const user = await usermodel.findOne({email});

          if(!user){
                    return res.status(409).json({
                              message:"invalid user"
                    })
          }

          const hashedpassword = crypto
          .createHash("sha256")
          .update(password)
          .digest("hex")

          if(user.password !== hashedpassword){
                    return res.status(400).json({
                              message:"Login failed",
                    })
          }

          const token = jwt.sign({id:user._id},config.JWT_SECRET,{expiresIn:"1d"});
          res.cookie("token",token,{
                    httpOnly: true,
                    secure: config.NODE_ENV === "production",
                    sameSite: "lax",
                    maxAge: 24 * 60 * 60 * 1000
          })

          return res.status(200).json({
            message:"login successful",
            user
          })
  
}

async function logout(req, res) {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(200).json({
                success: true,
                message: "Already logged out"
            });
        }

        // Add token to blacklist
        await blacklistmodel.create({ token });

        // Clear cookie
        res.clearCookie("token", {
            httpOnly: true,
            secure: config.NODE_ENV === "production",
            sameSite: "lax"
        });

        // Send response (THIS WAS MISSING)
        return res.status(200).json({
            success: true,
            message: "Logout successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function getme(req, res){
        const user = await usermodel.findById(req.user.id)

        if(!user){
            return res.status(400).json({
                message:"NO USER FOUND"
            })
        }

        res.status(200).json({
            message:"User Details fatched",
            user
        })
}



export default {register, login, logout, getme};