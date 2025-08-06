import jwt from "jsonwebtoken"
import User from "../models/user.model.js"
const authMiddleware = async(req, res, next) => {
    const authHeader = req.headers.authorization;
    console.log("USER : ",authHeader);
    try {
        const token = authHeader.split(' ')[1];
        
        if(!token){
            return res.status(400).json({error:"unauhorized: No token Provided"})
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if(!decoded){
            return res.status(400).json({error: "Unauthorized: Invalid Token"})
        }
        const user = await User.findOne({_id: decoded.userId}).select("-password")
        if(!user){
            return res.status(400).json({error: "User not found"})
        }
        req.user = user;
        next();
    } catch (error) {
        console.log(`error in protectroute : ${error}`)
        res.status(500).json({error: "Internal Server Error"})
    }
}

export default authMiddleware;