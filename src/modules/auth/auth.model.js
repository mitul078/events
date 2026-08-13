import mongoose from "mongoose";

const auth_schema = new mongoose.Schema({
    email: { type: String, unique: true, required: [true, "EMAIL REQUIRED"] },
    password: { type: String, required: [true, "PASSWORD REQUIRED"] },
    verified: { type: Boolean, default: false },
    role: { type: String, enum: ["USER", "ORGANIZER", "ADMIN"], default: "USER" }
})

const otp_schema = new mongoose.Schema({
    email: { type: String, unique: true },
    otp: String,
}, { timestamps: true })

const refresh_token = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "Auth", required: [true, "USER REQUIRED"] },
    refresh_token: { type: String, required: true },
    revoked: { type: Boolean, default: false },
    session_id: { type: String, required: true },
    expires_at: { type: Date, required: true }
})


otp_schema.index({ createdAt: 1 }, { expireAfterSeconds: 300 })

export const Auth = mongoose.model("Auth", auth_schema)
export const Otp = mongoose.model("Otp", otp_schema)
export const RefreshToken = mongoose.model("RefreshToken", refresh_token)
