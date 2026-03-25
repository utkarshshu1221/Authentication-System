import { verify } from "crypto";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "PLEASE PROVIDE A USERNAME"],
        unique: true,
    },
    email: {
        type: String,
        required: [true, "PLEASE PROVIDE AN EMAIL"],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "PLEASE PROVIDE A PASSWORD"],      
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },
    forgetPasswordToken: String,
    forgetPasswordTokenExpire: Date,
    verifyToken: String,
    verifyTokenExpire: Date
});

const User = mongoose.models.users || mongoose.model("users", userSchema);

export default User;