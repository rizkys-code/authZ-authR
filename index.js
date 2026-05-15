import 'dotenv/config'
import express from "express"
import cors from "cors"
import authRoutes from "./src/routes/auth.routes.js"

const app = express()
const port = 4000

app.use(express.json())
app.use(cors())

app.use("/auth", authRoutes)

app.listen(port,()=>{
    console.log(`app listening in port http://localhost:${port}`)
})