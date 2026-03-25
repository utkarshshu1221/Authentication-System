import {connect} from "@/dbConfig/dbConfig";
import User from "@/model/userModel";
import {NextRequest, NextResponse} from 'next/server'
import { getDataFromToken } from "@/helpers/detDataFromToken";

await connect()

export async function POST(request: NextRequest) {
    try {
        //extract data from token
        const userId = await getDataFromToken(request);
        const user = await User.findOne({_id: userId}).select("-password")
        //check if there is no user
        if(!user) {
            return NextResponse.json({message: "User not found"}, {status: 404})
        }
        return NextResponse.json({message: "User data found", data: user})
    } catch (error: any) {
        return NextResponse.json({error: error.message}, {status: 401})
    }
}