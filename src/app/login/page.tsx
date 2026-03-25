'use client'

import React, {useEffect, useState} from "react";

import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
    const router = useRouter();
    const [user, setUser] = useState({
        email: "",
        password: ""
    })

    const [buttonDisabled, setButtonDisabled] = useState(false);
    const [loading, setLoading] = useState(false);

    const onLogin = async () => {
        try {
            setLoading(true);
            const response = await axios.post("/api/users/login", user);
            console.log("Login successful", response.data);
            router.push("/profile")
            toast.success(response.data.message);
        } catch (error :any) {
            console.log("Login failed")
            router.push("/profile")
            toast.error(error.message)
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {user.email.length > 0 && user.password.length > 0  ? setButtonDisabled(false) : setButtonDisabled(true) }, [user])
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>{loading ? "Processing..." : "Login"}</h1>
            <hr />
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="Email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} className="p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="Password" value={user.password} onChange={(e) => setUser({...user, password: e.target.value})} className="p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button onClick={onLogin} disabled={buttonDisabled || loading} className={`px-4 py-2 bg-blue-500 text-white rounded ${buttonDisabled || loading ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-600"}`}>
                {loading ? "Processing..." : "Login"}
            </button>
            <Link href="/signup" className="ml-4 text-sm text-blue-500 hover:underline">Don't have an account?</Link>
        </div>
    )
}