import {registerUser, loginUser, refreshTokenService,logoutUser} from "../services/auth.service.js"
import { success, error } from "../../response.js"

export const register = async (req,res)=>{
    try {
        const {email, password, role} = req.body
        const result = await registerUser({email, password, role})
        return success(res,result,"User registered successfully")
    } catch (err) {
        return error(res, err.message)
    }
}

export const login = async (req,res)=>{
    try {
        const {email, password} = req.body
        const result = await loginUser({email, password})
        return success(res,result,"User logged in successfully")
    } catch (err) {
        return error(res, err.message)
    }
}


export const refresh = async (req, res) => {
    try {
        const { refreshToken } = req.body
        const result = await refreshTokenService(refreshToken)
        return success(res, result, "Token refreshed successfully")
    } catch (err) {
        return error(res, err.message)
    }
}

export const logout = async (req, res) => {
    try {
        const id = req.user.id
        const result = await logoutUser(id)
        return success(res, result, "Logged out successfully")
    } catch (err) {
        return error(res, err.message)
    }
}