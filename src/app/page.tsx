import React from "react";
import Signup from "./signup/page";
import Login from "./login/page";
import Profile from "./profile/page";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main >
        
        <Signup />
        <Login/>
        <Profile/>
       
      </main>
    </div>
  );
}
