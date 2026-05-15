import express from "express"
import {register, login, refresh,logout} from "../controller/auth.controller.js"
import { verifyToken,checkRole } from "../middleware/auth.middleware.js"

const router = express.Router()

// Public routes
router.post("/register", register)
router.post("/login", login)
router.post("/refresh",refresh)
router.post("/logout", verifyToken, logout)

// Protected routes (butuh token)
router.get("/profile", verifyToken, checkRole("admin", "user"), (req, res) => {
    res.json({ message: "User panel accessed", user: req.user })
})

// Admin only routes
router.get("/admin", verifyToken, checkRole("admin"), (req, res) => {
    res.json({ message: "Admin panel accessed", user: req.user })
})

export default router
