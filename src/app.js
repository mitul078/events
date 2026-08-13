import cookieParser from "cookie-parser";
import express from "express";
import { error_handler } from "./shared/middlewares/error.middleware.js";
import { authRoutes } from "./modules/auth/index.js";

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use("/api/v1/auth", authRoutes)
app.use(error_handler)

export default app