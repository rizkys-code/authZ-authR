import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import {insertUser, findUserByEmail, saveRefreshToken, findUserByRefreshToken} from "../model/userModel.js"

export const registerUser = async ({email, password, role}) =>{
    const [rows] =await findUserByEmail(email)

    if (rows.length > 0) {
        throw new Error("Email already exists")
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await insertUser({email, password: hashedPassword, role})

    return {
        message: "User registered successfully"
    }
}


export const loginUser = async ({email, password}) =>{
    const [rows] =await findUserByEmail(email)

    if (rows.length === 0) {
        throw new Error("User Not Found")
    }

    const user = rows[0]

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
        throw new Error("Email or password is incorrect")
    }

    const token = jwt.sign ({
        id: user.id,
        email: user.email,
        role: user.role
    },process.env.JWT_SECRET,{
        expiresIn: "2h"
    })

    const RefreshToken = jwt.sign ({id: user.id, email: user.email},
        process.env.JWT_REFRESH_SECRET,{ expiresIn:"7d"
    })
    
    await saveRefreshToken(user.id, RefreshToken)

    return {
        token,RefreshToken
    }
    
}

export const refreshTokenService = async(rt)=>{
    const [rows] = await findUserByRefreshToken(rt)

    if(rows.length === 0){
        throw new Error("User Not found In DB")
    }
    const user = rows[0]

    try {
        jwt.verify(rt,process.env.JWT_REFRESH_SECRET)
    } catch (error) {
        throw new Error("Refresh Token Expires or invalid")
    }


    const newAccessToken = jwt.sign({id:user.id, email: user.email},process.env.JWT_SECRET,{expiresIn:"1h"}
    )
    return {token: newAccessToken}
}

export const logoutUser = async(id)=>{
    await saveRefreshToken(id,null)
    return{
        message:"Success"
    }

}