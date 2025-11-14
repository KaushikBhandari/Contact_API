import { User } from "../Models/User.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

//Register User
 export const register = async (req,res)=>{
    const {name,email,password} = req.body
    if(!name || !email || !password )
        return res.status(400).json({message:"All fields are required"})
    // console.log(req.body)
    let newUser = await User.findOne({email})
    if(newUser) return res.json({message:'User already exist...'})

     const hashPass = await bcrypt.hash(password,10)   

    newUser = await User.create({
        name,
        email,
        password:hashPass
    })
    res.json({message:'User Registered'})
}

//User LogIn
export const login = async (req,res)=>{
    const {email,password} = req.body
    const user = await User.findOne({email})
    if(!user) return res.status(404).json({message:'User not found'})
    
     const validPass = await bcrypt.compare(password,user.password)   
    if(!validPass) return res.json({message:"Incorrect Password"})
        const token = jwt.sign({userId:user._id},process.env.SWT_Secret,{expiresIn:'1d'})
    res.json({message:`Welcome back ${user.name}`,token})
}