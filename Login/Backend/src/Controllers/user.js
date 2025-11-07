import {userModel} from '../Models/user.js';
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const registerUserController = async (req,res)=>{
    const {username , email , password} = req.body
    const hashPassword = await bcrypt.hash(password, Number(process.env.SALT_ROUNDS))
    const user = await userModel.create({
        username,
        email,
        password : hashPassword
    })
//     const token = jwt.sign({
//         id:user._id,
//         email: user.email
//     }, process.env.JWT_SECRET, {
//         expiresIn: '1d'
//     }) 
//     res.cookie("token", token, {
//   sameSite: 'strict'
// });
    res.status(201).json({
        user, token
    })
}
export const loginUserController = async (req,res)=>{
    const{email,password}=req.body
    const user = await userModel.findOne({
        email
    })
    if(!user){
        res.status(401).json({
            massage:"ivalid email or password"
        })
    }
    const ismatch = await bcrypt.compare(password,user.password)
    if(!ismatch){
        res.status(401).json({
            massage:"ivalid email or password"
        })
    }
    req.cookie("token",token)
    res.status(200).json({
        user,token
    })
}
export default {registerUserController,loginUserController};