'use client'
import axios from "axios";
import { set } from "mongoose";
import { useRouter } from "next/dist/client/components/navigation";
import Link from "next/link";
import React, { useState, useEffect } from "react";


export default function VerifyEmail() {
// const router = useRouter();

    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);

    const verifyUserEmail = async () => {
        try {
            await axios.post("/api/users/verifyemail", { token });
            setVerified(true);  
        } catch (error: any) {
            setError(true);
            console.log(error.response.data)
        }
    };

    useEffect(() => {
        setError(false);
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");

        // const {query} = router;
        // const urlToken2 = query.token;
    }, []);

    useEffect(() => {
        setError(false);
        if (token.length > 0) {
            verifyUserEmail();
        }
    }, [token]);
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl font-bold">Verify Your Email</h1>
            <h2 className="p-2 bg-orange-500 text-black">
                {token ? `${token}`: 'no token'}
            </h2>
            {verified && (
                <div>
                    <h2 className="text-2xl font-bold">Email Verified!</h2>
                    <p>You can now login to your account.<Link href="/login">Login</Link></p>
                </div>
            )}
            {error && (
                <div>
                    <h2 className="text-2xl font-bold text-red-500">Verification Failed</h2>
                    <hr />
                    <p>Please check your email for a verification link to activate your account.</p>
                </div>
            )}
        </div>
    )
}

