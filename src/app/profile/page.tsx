'use client'
import React, {useState} from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";    
import Link from "next/link";

export default function Profile() {
    const router = useRouter();
    const [data, setData] = useState("nothing");

    const getUserDetails = async () => {
        try {
            const res = await axios.post("/api/users/me");
            console.log(res.data.data._id)
            setData(res.data.data._id);
        } catch (error: any) {
            console.log("Failed to get user details")
            toast.error(error.response?.data?.error || error.message)
        }
    }
    const onLogout = async () => {
        try {
            await axios.get("/api/users/logout"); 
            toast.success("Logout successful");
            router.push("/login")     
        } catch (error :any) {
            console.log("Logout failed")
            toast.error(error.message)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Profile Page</h1>
            <hr />
            <h2>{data === "nothing" ? "No user details available" : <Link href={`/profile/${data}`}> {data}</Link>}</h2>
            <hr/>
            <button onClick={getUserDetails} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">Get User Details</button>
            <button onClick={onLogout} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 mt-4">Logout</button>
        </div>
    )
}