import {connect} from "@/dbConfig/dbConfig";
import User from "@/model/userModel";
import {NextRequest, NextResponse} from 'next/server'
import bcrypt from "bcryptjs";
import {sendEmail} from '@/helpers/mailer';

await connect()

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const {username, email, password} = reqBody;
        // validation
        console.log(reqBody)
        const user =await User.findOne({email})

        if(user) {
            return NextResponse.json({error: "User already exists"}, {status: 400})
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
        })
        const saveUser = await newUser.save();
        console.log(saveUser)

        //send verification email
        try {
            await sendEmail({email, emailType: "VERIFY", userId: saveUser._id})
        } catch (emailError: any) {
            console.log("Email sending failed:", emailError.message)
            // Continue without failing the signup
        }

        return NextResponse.json({message: "User created successfully", success: true, user: {username: saveUser.username, email: saveUser.email}})

    } catch (error:any) {
        return NextResponse.json({error: error.message}, {status: 500})
    }
}