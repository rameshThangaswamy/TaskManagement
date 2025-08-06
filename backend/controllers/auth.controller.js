import User from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import generateToken from '../utils/generateToken.js';

export const signup = async(req, res) => {
    try {
        const { username, email, password } = req.body;
        
        let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if(!regex.test(email)){
            return res.status(400).json({error:"Invalid Email Format"})
        }
        const existingEmail = await User.findOne({email})
        const existingUser = await User.findOne({username})

        if(existingEmail || existingUser){
            return res.status(400).json({error: "Already Existing User or Email"})
        }
        // hashing the password
        // 123456 = cdcefrggtgtrhmkimtrhmyr
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password:hashedPassword
        })

        if(newUser){
            generateToken(newUser._id, res)
            await newUser.save();
            res.status(200).json({
                status:true,
                code:200,
                message:"User Signup Successfully!"})
        }else{
            res.status(400).json({error:"Invalid User Data"})
        }

    } catch (error) {
        console.log(`Error in signup controller : ${error}`)
        res.status(500).json({"error":"Internal Server Error"});
    }
}

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({username})
        const isPasswordCorrect = await bcrypt.compare(password, user?.password||"")
        if(!user || !isPasswordCorrect){
            return res.status(400).json({error: "Invalid username or password"})
        } 
        const authToken = generateToken(user._id, res)
       res.status(200).json({
            status: true,
            code: 200,
            data: {
                username: user.username,
                email: user.email,
                token: authToken 
            },
            message: "User login Successfully!"
        });
    } catch (error) {
        console.log(`Error : ${error}`)
        res.status(500).json({error:"Internal server error"})
    }
}

export const logout = async(req, res) => {
    try {
        res.cookie("jwt","",{maxAge:0})
        res.status(200).json({message:"User Logout Successfully"})
    } catch (error) {
        console.log(`Error in logout controller: ${error}`)
        res.status(500).json({error:"Internal server error"})
    }
}

export const getMe = async(req, res) => {
    try {
        const user = await User.findOne({_id: req.user._id}).select("-password")
        res.status(200).json({
            status:true,
            code:200,
            data:user,
            message: "User data fetched Successfully!"})
    } catch (error) {
        console.log(`Error in getMe controller: ${error}`)
        res.status(500).json({error:"Internal server error"})
    }
}