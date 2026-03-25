'use client'

import React, {useEffect, useState} from "react";

import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
    const router = useRouter();
    const [user, setUser] = useState({
        email: "",
        password: "",
        username: ""
    })

    const [buttonDisabled, setButtonDisabled] = useState(false);
    const [loading, setLoading] = useState(false);

    const onSignup = async () => {
        try {
            setLoading(true);
            const response = await axios.post("/api/users/signup", user);
            console.log("Signup successful", response.data);
            toast.success(response.data.message);
        } catch (error :any) {
            console.log("Signup failed")
            router.push("/login")
            toast.error(error.message)
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {user.email.length > 0 && user.password.length > 0 && user.username.length > 0 ? setButtonDisabled(false) : setButtonDisabled(true) }, [user])
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>{loading ? "Processing..." : "Signup"}</h1>
            <hr />
            <label htmlFor="username">Username</label>
            <input id="username" value={user.username} onChange={(e) => setUser({...user, username: e.target.value})} type="text" placeholder="Username" className="p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="Email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} className="p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="Password" value={user.password} onChange={(e) => setUser({...user, password: e.target.value})} className="p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button onClick={onSignup} disabled={buttonDisabled || loading} className={`px-4 py-2 bg-blue-500 text-white rounded ${buttonDisabled || loading ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-600"}`}>
                {loading ? "Processing..." : "Signup"}
            </button>
            <Link href="/login" className="ml-4 text-sm text-blue-500 hover:underline">Already have an account?</Link>
        </div>
    )
}