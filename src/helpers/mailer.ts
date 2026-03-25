import User from "@/model/userModel";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";

export const sendEmail = async ({email, emailType,userId}:any ) => 
    {
    try {
        
        const hashedToken = await bcrypt.hash(userId.toString(), 10);

        if (emailType === "VERIFY") {
            const updateUser= await User.findByIdAndUpdate(userId,{
                $set: {verifyToken: hashedToken, verifyTokenExpire: new Date(Date.now() + 3600000) 
                }
        }) // 1 hour)}
                
        } else if (emailType === "RESET") {
            const updateUser= await User.findByIdAndUpdate(userId,{
                $set: {forgetPasswordToken: hashedToken, forgetPasswordTokenExpire: new Date(Date.now() + 3600000) 
                }
        }) 
        }

        var transport = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: 'utk@example.com',
            to: email,
            subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password" ,
            //text: "Hello world?", // Plain-text version of the message
            html: `<p>Click <a href="${process.env.DOMAIN}/verify-email?token=${hashedToken}"> here </a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
            or copy and paste this link in your browser:
            <br> ${process.env.DOMAIN}/verify-email?token=${hashedToken}
            </p>`,
                   
        };

        const mailResponse = await transport.sendMail(mailOptions);
        return mailResponse;

    } catch (error:any) {
        throw new Error(error.message);

    }
   
}